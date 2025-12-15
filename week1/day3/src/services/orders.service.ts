import type { Order} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllOrder = async () : Promise<{Order:Order[], total: number } > => {
    const Order = await prisma.order.findMany({
      where:{ deletedAt: null }
    })
    const total = Order.length
    

    return { Order : Order , total}
}

export const getOrderById = async (id: string) => { const numId = parseInt(id); 

const Order = await prisma.order.findUnique({
  where: {id : numId,
          deletedAt: null
  },
})

    if (!Order) {
     throw new Error ('User tidak ditemukan')
    }

return Order
}


export const searchOrder = async (id?: number, user_id?: number, total?: number) => {
    const allOrder = await prisma.order.findMany({
        where: { deletedAt: null }
    })
    
    let result = allOrder
    
    if (id) {
        result = result.filter(p => p.id === id)
    }
    
    if (user_id) {
        result = result.filter(p => p.user_id === user_id) 
    }

    if (total) {              
        result = result.filter(p => p.total.toNumber() === total)
    }
    
    return result
}


export const createOrder = async (data: {id: number, user_id: number, total: number }) : Promise<Order> => {
      return await prisma.order.create({ data:{
        id: data.id,
        user_id: data.user_id,
        total: data.total,
        deletedAt: null },
        
       })
}


export const updateOrder = async (id: string, data : Partial<Order>) => {
    await getOrderById(id)

    const numid = parseInt(id);

    return prisma.order.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}


export const deleteOrder = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.order.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}