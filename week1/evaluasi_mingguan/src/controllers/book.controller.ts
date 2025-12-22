import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createBook, deleteBook, getAllBook, getBookById, updateBook } from "../services/book.service"


export const getAllBookHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllBook({
      page,
      limit,
      search,
      sortBy,
      sortOrder
    })

    const pagination = {
      page: result.currentPage,
      limit,
      total: result.total,
      totalPages: result.totalPages
    }

    successResponse(
        res,
        'buku berhasil ditambahkan',
        result.book,
        pagination
    )
    
}

export const getBookByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const book = await getBookById(req.params.id)
    

    successResponse(
      res,
      "book sudah diambil",
      book
   )
}

export const createBookHandler = async (req: Request, res: Response ) => {


    const { judul, penulis, penerbit, status,category} = req.body
    const data = {
      judul : judul.toString(),
      penulis : penulis.toString(), 
      penerbit : penerbit.toString(),
      status : status.toString, 
      category : category.toString(),
    }

    const book = await createBook(data)

  successResponse(
    res,
    "book berhasil ditambakan",
    book,
    null,
    201
  )

}

export const updateBookHandler = async (req: Request, res: Response) => {
  const book = updateBook(req.params.id!, req.body)

  successResponse(
    res,
    "book berhasil di update",
    book
  );
}

export const removeBookHandler =  (req: Request, res: Response) => {
  const deleted = deleteBook(req.params.id!)

  res.json({
    success: true,
    message: "Book berhasil dihapus",
    data: deleted
  });
}