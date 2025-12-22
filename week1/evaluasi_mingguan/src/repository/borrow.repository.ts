import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.BorrowWhereInput,
    orderBy: Prisma.BorrowOrderByWithRelationInput
) =>{
    return await prisma.borrow.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {borrowItem: true}
    })
}

export async function countAll( where : Prisma.BorrowWhereInput) {
        return await prisma.borrow.count({ where } )
}

export async function findById( id: number) {
    return await prisma.borrow.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
        include: {
            borrowItem: true
        }
    })
}

export async function create(data: Prisma.BorrowCreateInput ) {
    return await prisma.borrow.create ({data})
}

export async function update( id: number, data: Prisma.BorrowUpdateInput) {
    return await prisma.borrow.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.borrow.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






