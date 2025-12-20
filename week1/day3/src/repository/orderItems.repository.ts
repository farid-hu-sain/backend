import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.OrderItemsWhereInput,
    orderBy: Prisma.OrderItemsOrderByWithRelationInput
) =>{
    return await prisma.orderItems.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {
            product: true,
            order: true
        }
    })
}

export async function countAll( where : Prisma.OrderItemsWhereInput) {
        return await prisma.orderItems.count({ where } )
}

export async function findById( id: number) {
    return await prisma.orderItems.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
        include: {
            product: true,
            order: true
        }
    })
}

export async function create(data: Prisma.OrderItemsCreateInput ) {
    return await prisma.orderItems.create ({data})
}

export async function update( id: number, data: Prisma.OrderItemsUpdateInput) {
    return await prisma.orderItems.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.orderItems.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






