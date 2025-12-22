import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createCategory, deleteCategory, getAllCategory, getCategoryById, updateCategory } from "../services/category.service"


export const getAllCategoryHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllCategory({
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
        'Category berhasil ditambahkan',
        result.category,
        pagination
    )
    
}

export const getCategoryByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const category = await getCategoryById(req.params.id)
    

    successResponse(
      res,
      "kategori sudah diambil",
      category
   )
}

export const createCategoryHandler = async (req: Request, res: Response ) => {

    const { nama, deskripsi,} = req.body
    const data = {
      nama : nama.toString(),
      deskripsi : deskripsi.toString(), 
    }

    const users = await createCategory(data)

  successResponse(
    res,
    "kategori berhasil ditambakan",
    users,
    null,
    201
  )

}

export const updateCategoryHandler = async (req: Request, res: Response) => {
  const category = updateCategory(req.params.id!, req.body)

  successResponse(
    res,
    "category berhasil di update",
    category
  );
}

export const removeCategoryHandler =  (req: Request, res: Response) => {
  const deleted = deleteCategory(req.params.id!)

  res.json({
    success: true,
    message: "Category berhasil dihapus",
    data: deleted
  });
}