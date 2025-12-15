import type { Request, Response } from "express";

import { errorResponse, successResponse } from "../utils/response";
import { createBook ,getAllBook, getBookById, deleteBook, searchBook } from "../services/book.service";





export const getAllBookHandler = async (_req: Request, res: Response) => {
    const book = await getAllBook()

    successResponse(
        res,
        "Buku berhasil ditambahkan",
        book,
        null,
        200
    )
}


export const getBookByIdHandler = (req: Request, res: Response) => {

    if(!req.params.id) {
        return errorResponse(
            res,
            "parameternya tidak ada"
        )
    }
    const book = getBookById(req.params.id)

    successResponse(
        res,
        "Buku telah diambil",
        book
    )
}


export const searchBookHandler = async (req: Request, res: Response) => {
  const { nama  } = req.query;

  const result = await searchBook( nama?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}


export const createBookHandler = async (req: Request, res: Response) => {
    const { judul, penulis, penerbit, status } = req.body;
    
    const book = await createBook({ judul, penulis, penerbit, status });
    
    successResponse(
        res,
        "Berhasil",
        book, 
        null, 
        201);
};




export const removeBookHandler =  (req: Request, res: Response) => {
    const deleted = deleteBook(req.params.id!)

    res.json({
    success: true,
    message: "Buku berhasil dihapus",
    data: deleted
  });
}