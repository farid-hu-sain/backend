
import type { Book  } from '../generated/client';
import { getPrisma } from '../prisma';

const prisma = getPrisma()

// Get All Categories
export const getAllBook = async () : Promise<{Book:Book[], total: number}> => {
const book = await prisma.book.findMany({
    where : {deletedAt : null}
}) 
    const total = book.length

    return { Book: book, total}
};

// Get Category by ID
export const getBookById = async (id: string) => { 
    const numId = parseInt(id)

    return await prisma.book.findUnique({
        where: { 
            id: numId,
            deletedAt: null }
    })
};


export const createBook = async (data: {judul : string, penulis: string, penerbit : string, status: boolean}) : Promise<Book> => {
      return await prisma.book.create({ data:{
        judul: data.judul,
        penulis: data.penulis,
        penerbit: data.penerbit,
        status: data.status,
        deletedAt: new Date() },
        
       })
}


export const searchBook = async (judul? : string) => {
    const allUsers = await prisma.book.findMany({
        where: {deletedAt: null}
    })
    let result = allUsers
    
      if (judul) {
        result = result.filter(p => 
          p.judul.toLowerCase().includes((judul as string).toLowerCase())
        );
      }   
    return result
}

export const updateUser = async (id: string, data : Partial<Book>) => {
    await getBookById(id)

    const numid = parseInt(id);

    return prisma.book.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}


export const deleteBook = async (id: string) => {
    const numId = parseInt(id);

    return await prisma.book.delete({
        where: {id: numId,
            deletedAt: new Date()
        }
    })

};


