
import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.UserWhereInput,
    orderBy: Prisma.UserOrderByWithRelationInput
) =>{
    return await prisma.user.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {
            orders: true,
            profile: true
        }
    })
}

export async function countAll( where : Prisma.UserWhereInput) {
        return await prisma.user.count({ where } )
}

export async function findById( id: number) {
    return await prisma.user.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
       include: {
            orders: true,
            profile: true
        }
    })
}

export async function create(data: Prisma.UserCreateInput ) {
    return await prisma.user.create ({data})
}

export async function update( id: number, data: Prisma.UserUpdateInput) {
    return await prisma.user.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.user.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






