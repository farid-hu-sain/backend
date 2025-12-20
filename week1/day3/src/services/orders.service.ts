import type { Order, Prisma} from "../generated/client"
import { getPrisma } from "../prisma";
import * as orderRepo from "../repository/order.repository"

const prisma = getPrisma()


export interface CreateOrder {
  orderItem: OrderItemInput[]

}

export interface OrderItemInput {
  productId: number
  quantity: number
}


interface FindAllParams {
  page: number
  limit: number
  search?: {
    userId?: number,
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface OrderListRespone{
    order:Order[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const checkoutOrder = async (data: CreateOrder, userId: number) => {
  return prisma.$transaction(async (tx) => {

    if (!data.orderItem.length) {
      throw new Error("Order item tidak boleh kosong")
    }

    let total = 0

    const products = await tx.product.findMany({
      where: {
        deletedAt: null,
        id: { in: data.orderItem.map(i => i.productId) }
      },
      select: {
        id: true,
        price: true,
        stock: true
      }
    })

    const productMap = new Map(products.map(p => [p.id, p]))
    const orderItemsData = []

    for (const item of data.orderItem) {
      const product = productMap.get(item.productId)

      if (!product) throw new Error(`Product ${item.productId} tidak ditemukan`)
      if (product.stock < item.quantity) {
        throw new Error(`Stock produk ${item.productId} tidak cukup`)
      }

      total += Number(product.price) * item.quantity

      orderItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        priceAtTime: product.price
      })

      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      })
    }

    return tx.order.create({
      data: {
        userId:userId,
        total,
        orderItems: { create: orderItemsData }
      },
      include: {
        user: true,
        orderItems: { include: { product: true } }
      }
    })
  })
}






// ==========================================================================






export const getAllOrder = async (params: FindAllParams) : Promise<OrderListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.OrderWhereInput = {
      deletedAt : null
    }

    if (search?.userId) {whereClause.userId = { equals: Number(search.userId) }}
   

    const sortCriteria :  Prisma.OrderOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const order = await orderRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await orderRepo.countAll(whereClause)


    return { 
      order,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getOrderById = async (id: string) : Promise<Order>=> {  
const numId = parseInt (id)


const order = await orderRepo.findById(numId)
    if (!order) {
     throw new Error ('Order tidak ditemukan')
    }

return order
}


export const createOrder = async (data: {
  userId: number, 
  total: number, 
  orderItems: {
    productId: number,
    quantity: number,
    priceAtTime: number
  }[]
}) : Promise<Order> => {
  return await orderRepo.create(data as any)  
}


export const updateOrder = async (id: string, data : Partial<Order>) : Promise<Order> => {
  await getOrderById(id)

  const numId = parseInt(id)

  return await orderRepo.update(numId, data)
}

export const deleteOrder = async (id: string) => {
const numId = parseInt (id)

    return await orderRepo.softdelete(numId)
}