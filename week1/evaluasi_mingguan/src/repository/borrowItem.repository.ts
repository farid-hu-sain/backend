import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.BorrowItemWhereInput,
    orderBy: Prisma.BorrowItemOrderByWithRelationInput
) =>{
    return await prisma.borrowItem.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {
            book: true,
            borrow: true}
    })
}

export async function countAll( where : Prisma.BorrowItemWhereInput) {
        return await prisma.borrowItem.count({ where } )
}

export async function findById( id: number) {
    return await prisma.borrowItem.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
        include: {
            book: true,
            borrow: true
        }
    })
}

export async function create(data: Prisma.BorrowItemCreateInput ) {
    return await prisma.borrowItem.create ({data})
}

export async function update( id: number, data: Prisma.BorrowItemUpdateInput) {
    return await prisma.borrowItem.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.borrowItem.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






