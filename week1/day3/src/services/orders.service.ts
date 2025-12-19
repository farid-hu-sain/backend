import type { Order} from "../generated/client"
import { getPrisma } from "../prisma";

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
    
    const whereClause : any = {
      deletedAt : null
    }
    if (search?.userId) {whereClause.userId = { equal : search.userId}}


    const order = await prisma.order.findMany({
      skip: skip,
      take: limit,
      where: whereClause,
      orderBy: sortBy? { [sortBy] : sortOrder || "desc"} : { createdAt : "desc"},
      include: { 
        orderItems: true,
        user: true}
    })
    const total = await prisma.product.count({
      where: whereClause
    })


    return { 
      order,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}



export const getOrderById = async (id: string) => {
  const numId = Number(id)

  if (Number.isNaN(numId)) {
    throw new Error('Invalid order id')
  }

  return prisma.order.findUnique({
    where: {
      id: numId,
      deletedAt: null
    },
    include: {
      user: true,
      orderItems: {
        include: {
          product: true
        }
      }
    }
  })
}



export const searchOrder = async (id? : number) => {
    const allOrder = await prisma.order.findMany({
      where: {deletedAt: null}
    })
    
    let result = allOrder
      if (id) {
        result = result.filter(p => p.id === Number(id)
        );
      }
    
    return result
}

export const createOrder = async (data: {id: number, userId: number, total: number }) : Promise<Order> => {
      return await prisma.order.create({ data:{
        id: data.id,
        userId: data.userId,
        total: data.total },
        
       })
}

export const updateOrder = async (id: string, data : Partial<Order>) => {
    await getOrderById(id)

    const numid = parseInt(id);

    return prisma.order.update({
      where: { id: numid},
      data : {
        ...data,
      }
    })
}

export const deleteOrder = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.order.update({
        where: {id: numid}, 
        data: { deletedAt: new Date() }
    })
}