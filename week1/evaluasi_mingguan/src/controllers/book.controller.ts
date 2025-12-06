import type { Request, Response } from "express";
import { createBook, deleteUser, getAllBooks, getBooksById, searchBook, updateBook } from "../services/book.service";
import { errorResponse, successResponse } from "../utils/response";


export const getAllBooksHandler = (req: Request, res: Response) => {
    const {books, total} = getAllBooks()

    successResponse(
        res,
        "buku berhasil ditambahkan",
        {
            jumlah: total,
            data: books
        }
    )
}


export const getBookByIdHandler = (req: Request, res: Response) => {
    if(!req.params.id) {
        return errorResponse(
            res,
            "parameternya tidak ada"
        )
    }
    const book = getBooksById(req.params.id)

    successResponse(
        res,
        "buku telah diambil",
        book
    )
}


export const searchBookHandler = (req: Request, res: Response) => {
  const { judul, penerbit, penulis } = req.query;

  const result = searchBook( judul?.toString(), penerbit?.toString(), penulis?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}


export const createBookHandler = (req: Request, res: Response) => {
    const { judul, penulis, penerbit } = req.body
    const books = createBook(judul, penulis, penerbit)

    successResponse(
        res,
        "buku berhasil ditambakan",
        books,
        null,
        201
    )
}


export const updateBookHandler =  (req: Request, res: Response) => {
    const book = updateBook(req.params.id!, req.body)

    successResponse( 
        res,
        "buku berhasil di update",
        book
    )
}


export const removeBookHandler =  (req: Request, res: Response) => {
    const deleted = deleteUser(req.params.id!)

    res.json({
    success: true,
    message: "buku berhasil dihapus",
    data: deleted[0]
  });
}