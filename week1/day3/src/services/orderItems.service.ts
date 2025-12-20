import type { Prisma, OrderItems} from "../generated/client"
import * as orderItemsRepo from "../repository/orderItems.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    orderId?: number,
    productId?: number,
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface OrderItemsListRespone{
    orderItems:OrderItems[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllOrderItems = async (params: FindAllParams) : Promise<OrderItemsListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.OrderItemsWhereInput = {
      deletedAt : null
    }

    if (search?.orderId) {whereClause.orderId = { equals: Number(search.orderId) }}
    if (search?.productId) {whereClause.productId = { equals: Number(search.productId) }}

    const sortCriteria :  Prisma.OrderItemsOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const orderItems = await orderItemsRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await orderItemsRepo.countAll(whereClause)


    return { 
      orderItems,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getOrderItemsById = async (id: string) : Promise<OrderItems>=> {  
const numId = parseInt (id)


const orderItems = await orderItemsRepo.findById(numId)
    if (!orderItems) {
     throw new Error ('OrderItems tidak ditemukan')
    }

return orderItems
}


export const createOrderItems = async (data: Prisma.OrderItemsCreateInput) : Promise<OrderItems> => {
  return await orderItemsRepo.create(data);
}


export const updateOrderItems = async (id: string, data : Partial<OrderItems>) : Promise<OrderItems> => {
  await getOrderItemsById(id)

  const numId = parseInt(id)

  return await orderItemsRepo.update(numId, data)
}

export const deleteOrderItems = async (id: string) => {
const numId = parseInt (id)

    return await orderItemsRepo.softdelete(numId)
}