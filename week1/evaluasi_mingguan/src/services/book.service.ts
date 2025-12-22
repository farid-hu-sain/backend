import type { Prisma, Book} from "../generated/client"
import * as bookRepo from "../repository/book.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    judul?: string,
    penulis?: string,
    penerbit?: string
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface BookListRespone{
    book:Book[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllBook = async (params: FindAllParams) : Promise<BookListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.BookWhereInput = {
      deletedAt : null
    }

    if (search?.judul){whereClause.judul = { contains: search.judul, mode: "insensitive"}}
    if (search?.penulis){whereClause.penulis = { contains: search.penulis, mode: "insensitive"}}
    if (search?.penerbit){whereClause.penerbit = { contains: search.penerbit, mode: "insensitive"}}

    const sortCriteria :  Prisma.BookOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const book = await bookRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await bookRepo.countAll(whereClause)


    return { 
      book,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getBookById = async (id: string) : Promise<Book>=> {  
const numId = parseInt (id)


const book = await bookRepo.findById(numId)
    if (!book) {
     throw new Error ('Book tidak ditemukan')
    }

return book
}


export const createBook = async (data: Prisma.BookCreateInput) : Promise<Book> => {
      return await bookRepo.create(data)
}


export const updateBook = async (id: string, data : Partial<Book>) : Promise<Book> => {
  await getBookById(id)

  const numId = parseInt(id)

  return await bookRepo.update(numId, data)
}

export const deleteBook = async (id: string) => {
const numId = parseInt (id)

    return await bookRepo.softdelete(numId)
}