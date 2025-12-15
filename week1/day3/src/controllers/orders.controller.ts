import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createOrder, deleteOrder, getAllOrder, getOrderById, searchOrder, updateOrder } from "../services/orders.service"


export const getAllOrderhandler =  async (_req: Request, res: Response) => {
    const { Order, total} = await getAllOrder()

    successResponse(
        res,
        'Order berhasil ditambahkan',
        {
                jumlah: total,
                data: Order
        }
    )
    
}

export const getOrderByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const order = await getOrderById(req.params.id)
    

    successResponse(
      res,
      "Order sudah diambil",
      order
   )
}

export const searchOrderHandler = async (req: Request, res: Response) => {
  const { id, user_id, total } = req.query;

  const result = await searchOrder(Number(id), Number(user_id), Number(total))

  res.json({
    success: true,
    filtered_result: result
  });
}

export const createOrderHandler = async (req: Request, res: Response ) => {
const { id, user_id, total } = req.body
    const data = {
      id : Number(id),
      user_id : Number(user_id), 
      total : Number(total) 
    }

    const users = await createOrder(data)

  successResponse(
    res,
    "Order berhasil ditambakan",
    users,
    null,
    201
  )

}

export const updateOrderHandler = async (req: Request, res: Response) => {
  const order = updateOrder(req.params.id!, req.body)

  successResponse(
    res,
    "Order berhasil di update",
    order
  );
}


export const deleteOrderHandler =  (req: Request, res: Response) => {
  const deleted = deleteOrder(req.params.id!)

  res.json({
    success: true,
    message: "User berhasil dihapus",
    data: deleted
  });
}