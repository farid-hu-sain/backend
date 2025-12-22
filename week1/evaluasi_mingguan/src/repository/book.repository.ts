import { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async ( 
    skip : number, 
    take: number, 
    where: Prisma.BookWhereInput,
    orderBy: Prisma.BookOrderByWithRelationInput
) =>{
    return await prisma.book.findMany ({
        skip, 
        take,
        where,
        orderBy,
        include: {category: true}
    })
}

export async function countAll( where : Prisma.BookWhereInput) {
        return await prisma.book.count({ where } )
}

export async function findById( id: number) {
    return await prisma.book.findUnique({ 
        where: {
            id,
            deletedAt: null
        },
        include: {
            category: true
        }
    })
}

export async function create(data: Prisma.BookCreateInput ) {
    return await prisma.book.create ({data})
}

export async function update( id: number, data: Prisma.BookUpdateInput) {
    return await prisma.book.update ({
        where: {id},
        data
    })
}

export async function softdelete(id: number) {
    return await prisma.book.update({
        where : {id},
        data : {
            deletedAt: new Date()
        }
    })
}






