import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createBorrowItem, deleteBorrowItem, getAllBorrowItem, getBorrowItemById, updateBorrowItem } from "../services/borrowItem.service"


export const getAllBorrowItemHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllBorrowItem({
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
        result.borrowItem,
        pagination
    )
    
}

export const getBorrowItemByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const borrowItem = await getBorrowItemById(req.params.id)
    

    successResponse(
      res,
      "borrowItem sudah diambil",
      borrowItem
   )
}

export const createBorrowItemHandler = async (req: Request, res: Response ) => {


    const { quantity, returned, borrowId, bookId} = req.body
    const data = {
      quantity : Number(returned),
      returned : Number(quantity),
      borrowId : Number(borrowId),
      bookId : Number(bookId)
    }

    const borrowItem = await createBorrowItem(data)

  successResponse(
    res,
    "borrowItem berhasil ditambakan",
    borrowItem,
    null,
    201
  )

}

export const updateBorrowItemHandler = async (req: Request, res: Response) => {
  const borrowItem = updateBorrowItem(req.params.id!, req.body)

  successResponse(
    res,
    "borrowItem berhasil di update",
    borrowItem
  );
}

export const removeBorrowItemHandler =  (req: Request, res: Response) => {
  const deleted = deleteBorrowItem(req.params.id!)

  res.json({
    success: true,
    message: "BorrowItem berhasil dihapus",
    data: deleted
  });
}