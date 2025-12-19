import type { Request, Response } from "express" 
import {  checkoutOrder } from "../services/orders.service"
import { successResponse } from "../utils/response"
import { createOrder, deleteOrder, getAllOrder, getOrderById, searchOrder, updateOrder } from "../services/orders.service"

export interface OrderRequest extends Request {
    userId: number
    total: number
    orderItems: OrderItems[]

}

export interface OrderItems {
    productId: number
    quantity: number
}

export const checkoutHandler = async (req: Request, res: Response) => {
  if (!req.user?.id) {
    throw new Error ('user Id tidak ditemukan')
  }
    const result = await checkoutOrder(req.body, req.user.id)

    successResponse (
      res,
      "Order berhasil dibuat",
      result,
      null,
      201
    )
}




export const getAllOrderHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllOrder({
      page,
      limit,
      search,
      sortBy,
      sortOrder
    })

    const pagination = {
      page: result.currentPage,
      limit,
      total: result.total,
      totalPages: result.totalPages
    }

    successResponse(
        res,
        'Order berhasil ditambahkan',
        result.order,
        pagination
    )
    
}


export const getOrderByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const orderItem = await getOrderById(req.params.id)
    

    successResponse(
      res,
      "Order sudah diambil",
      orderItem
   )
}

export const searchOrderHandler = async (req: Request, res: Response) => {
  const { id  } = req.query;

  const result = await searchOrder(Number(id))

  res.json({
    success: true,
    filtered_result: result
  });
}

export const createOrderHandler = async (req: Request, res: Response ) => {
const { id, userId ,total  } = req.body
    const data = {
      id : Number(id),
      userId: Number(userId),
      total : Number(total), 

    }

    const order = await createOrder(data)

  successResponse(
    res,
    "Order berhasil ditambakan",
    order,
    null,
    201
  )

}

export const updateOrderHandler = async (req: Request, res: Response) => {
  const orderItem = updateOrder(req.params.id!, req.body)

  successResponse(
    res,
    "Order Item berhasil di update",
    orderItem
  );
}


export const deleteOrderHandler =  (req: Request, res: Response) => {
  const deleted = deleteOrder(req.params.id!)

  res.json({
    success: true,
    message: "Order berhasil dihapus",
    data: deleted
  });
}