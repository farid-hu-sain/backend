import type { OrderItems} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllOrderItem = async () : Promise<{OrderItem:OrderItems[], total: number } > => {
    const orderItem = await prisma.orderItems.findMany({
      where:{ deletedAt: null }
    })
    const total = orderItem.length
    

    return { OrderItem : orderItem , total}
}

export const getOrderItemById = async (id: string) => { const numId = parseInt(id); 

const orderItem = await prisma.orderItems.findUnique({
  where: {id : numId,
          deletedAt: null
  },
})

    if (!orderItem) {
     throw new Error ('order Item tidak ditemukan')
    }

return orderItem
}

export const searchOrderItem = async (id? : number) => {
    const allOrderItem = await prisma.orderItems.findMany({
      where: {deletedAt: null}
    })
    
    let result = allOrderItem
      if (id) {
        result = result.filter(p => p.id = Number(id)
        );
      }
    
    return result
}

export const createOrderItem = async (data: {id: number, orderId: number, productId: number, quantity: number}) : Promise<OrderItems> => {
      return await prisma.orderItems.create({ data:{
        id: data.id,
        productId: data.productId,
        orderId: data.orderId,
        quantity: data.quantity,
        deletedAt: null },
        
       })
}

export const updateOrderItem = async (id: string, data : Partial<OrderItems>) => {
    await getOrderItemById(id)

    const numid = parseInt(id);

    return prisma.orderItems.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteOrderItem = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.orderItems.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}