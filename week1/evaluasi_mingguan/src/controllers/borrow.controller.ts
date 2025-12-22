import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createBorrow, deleteBorrow, getAllBorrow, getBorrowById, updateBorrow } from "../services/borrow.service"


export const getAllBorrowHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllBorrow({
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
        'Peminjaman berhasil ditambahkan',
        result.borrow,
        pagination
    )
    
}

export const getBorrowByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const borrow = await getBorrowById(req.params.id)
    

    successResponse(
      res,
      "borrow sudah diambil",
      borrow
   )
}

export const createBorrowHandler = async (req: Request, res: Response) => {
  try {
    const { tanggal_Pinjam, tanggal_Pengembalian } = req.body;

    const borrow = await createBorrow({
      tanggal_Pinjam: new Date(tanggal_Pinjam),
      tanggal_Pengembalian:  new Date(tanggal_Pengembalian) 
    });

    return res.status(201).json({
      success: true,
      message: "Peminjaman berhasil ditambahkan",
      data: borrow
    });

  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const updateBorrowHandler = async (req: Request, res: Response) => {
  const borrow = updateBorrow(req.params.id!, req.body)

  successResponse(
    res,
    "borrow berhasil di update",
    borrow
  );
}

export const removeBorrowHandler =  (req: Request, res: Response) => {
  const deleted = deleteBorrow(req.params.id!)

  res.json({
    success: true,
    message: "Borrow berhasil dihapus",
    data: deleted
  });
}