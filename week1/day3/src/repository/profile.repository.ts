import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.ProfileWhereInput,
    orderBy: Prisma.ProfileOrderByWithRelationInput
) =>{
    return await prisma.profile.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {
            user: true}
    })
}

export async function countAll( where : Prisma.ProfileWhereInput) {
        return await prisma.profile.count({ where } )
}

export async function findById( id: number) {
    return await prisma.profile.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
        include: {
            user: true
        }
    })
}

export async function create(data: Prisma.ProfileCreateInput ) {
    return await prisma.profile.create ({data})
}

export async function update( id: number, data: Prisma.ProfileUpdateInput) {
    return await prisma.profile.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.profile.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






