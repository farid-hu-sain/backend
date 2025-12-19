import type { Request, Response } from "express";

import { errorResponse, successResponse } from "../utils/response";
import { createCategory, deleteCategory, getAllCategories, getCategoryById, searchCategory } from "../services/category.service";



export const getAllCategoryHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllCategories({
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
        'Kategori berhasil ditambahkan',
        result.category,
        pagination
    )
    
}


export const getCategoryByIdHandler = (req: Request, res: Response) => {

    if(!req.params.id) {
        return errorResponse(
            res,
            "parameternya tidak ada"
        )
    }
    const category = getCategoryById(req.params.id)

    successResponse(
        res,
        "kategori telah diambil",
        category
    )
}


export const searchCategoryHandler = async (req: Request, res: Response) => {
  const { name,  } = req.query;

  const result = await searchCategory( name?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}


export const createCategoryHandler = async (req: Request, res: Response) => {
    const { name} = req.body;
    
    const category = await createCategory(name);
    
    successResponse(
        res,
        "Berhasil",
        category, 
        null, 
        201);
};




export const removeCategoryHandler =  (req: Request, res: Response) => {
    const deleted = deleteCategory(req.params.id!)

    res.json({
    success: true,
    message: "Kategori berhasil dihapus",
    data: deleted
  });
}