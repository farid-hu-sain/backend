import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createOrderItem, deleteOrderItem, getAllOrderItem, getOrderItemById, searchOrderItem, updateOrderItem} from "../services/orderItems.service"


export const getAllOrderItemHandler =  async (_req: Request, res: Response) => {
    const { OrderItem, total} = await getAllOrderItem()

    successResponse(
        res,
        'Order berhasil ditambahkan',
        {
                jumlah: total,
                data: OrderItem
        }
    )
    
}

export const getOrderItemByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const orderItem = await getOrderItemById(req.params.id)
    

    successResponse(
      res,
      "Order Item sudah diambil",
      orderItem
   )
}

export const searchOrderItemHandler = async (req: Request, res: Response) => {
  const { id, user_id, total } = req.query;

  const result = await searchOrderItem(Number(id), Number(user_id), Number(total))

  res.json({
    success: true,
    filtered_result: result
  });
}

export const createOrderItemHandler = async (req: Request, res: Response ) => {
const { id, order_id ,user_id  } = req.body
    const data = {
      id : Number(id),
      order_id: Number(order_id),
      user_id : Number(user_id), 
    }

    const orderItem = await createOrderItem(data)

  successResponse(
    res,
    "Order berhasil ditambakan",
    orderItem,
    null,
    201
  )

}

export const updateOrderItemHandler = async (req: Request, res: Response) => {
  const orderItem = updateOrderItem(req.params.id!, req.body)

  successResponse(
    res,
    "Order Item berhasil di update",
    orderItem
  );
}


export const deleteOrderItemHandler =  (req: Request, res: Response) => {
  const deleted = deleteOrderItem(req.params.id!)

  res.json({
    success: true,
    message: "Order Item berhasil dihapus",
    data: deleted
  });
}