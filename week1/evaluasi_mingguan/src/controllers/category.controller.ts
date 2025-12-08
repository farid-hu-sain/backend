import type { Request, Response } from "express";

import { errorResponse, successResponse } from "../utils/response";
import { createCategory, deleteCategory, getAllCategories, getCategoryById, searchCategory, updateCategory } from "../services/category.service";


export const getAllCategoriesHandler = (req: Request, res: Response) => {
    const {categories, total} = getAllCategories()

    successResponse(
        res,
        "kategori berhasil ditambahkan",
        {
            jumlah: total,
            data: categories
        }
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


export const searchCategoryHandler = (req: Request, res: Response) => {
  const { judul, penerbit, penulis } = req.query;

  const result = searchCategory( judul?.toString(), penerbit?.toString(), penulis?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}


export const createCategoryHandler = (req: Request, res: Response) => {
    const { nama, deskripsi } = req.body
    const categories = createCategory(nama, deskripsi)

    successResponse(
        res,
        "kategori berhasil ditambakan",
        categories,
        null,
        201
    )
}


export const updateCategoryHandler =  (req: Request, res: Response) => {
    const category = updateCategory(req.params.id!, req.body)

    successResponse( 
        res,
        "kategori berhasil di update",
        category
    )
}


export const removeCategoryHandler =  (req: Request, res: Response) => {
    const deleted = deleteCategory(req.params.id!)

    res.json({
    success: true,
    message: "Kategori berhasil dihapus",
    data: deleted[0]
  });
}