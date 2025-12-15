import type { OrderItem} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllOrderItem = async () : Promise<{OrderItem:OrderItem[], total: number } > => {
    const orderItem = await prisma.orderItem.findMany({
      where:{ deletedAt: null }
    })
    const total = orderItem.length
    

    return { OrderItem : orderItem , total}
}

export const getOrderItemById = async (id: string) => { const numId = parseInt(id); 

const orderItem = await prisma.orderItem.findUnique({
  where: {id : numId,
          deletedAt: null
  },
})

    if (!orderItem) {
     throw new Error ('order Item tidak ditemukan')
    }

return orderItem
}

export const searchOrderItem = async (id? : number, user_id? : number, order_id? : number) => {
    const allOrderItem = await prisma.orderItem.findMany({
      where: {deletedAt: null}
    })
    
    let result = allOrderItem
      if (id) {
        result = result.filter(p => p.id = Number(id)
        );
      }
    
      if (user_id) {
        result = result.filter(p => p.user_id = Number(user_id));
      }
    
      if (order_id) {
        result = result.filter(p => p.order_id = Number (order_id))
      }
    return result
}

export const createOrderItem = async (data: {id: number, user_id: number, order_id: number}) : Promise<OrderItem> => {
      return await prisma.orderItem.create({ data:{
        id: data.id,
        user_id: data.user_id,
        order_id: data.order_id,
        deletedAt: null },
        
       })
}

export const updateOrderItem = async (id: string, data : Partial<OrderItem>) => {
    await getOrderItemById(id)

    const numid = parseInt(id);

    return prisma.orderItem.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteOrderItem = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.orderItem.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}