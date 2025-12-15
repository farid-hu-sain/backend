import type { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { createCategory, deleteCategory, getAllCategories, getCategoryById, searchCategory } from "../services/category.service";




export const getAllCategoriesHandler = async (_req: Request, res: Response) => {
    const categories = await getAllCategories()

    successResponse(
        res,
        "kategori berhasil ditambahkan",
        categories,
        null,
        200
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
    const { nama, deskripsi } = req.body;
    
    const category = await createCategory({
    nama,
    ...(deskripsi && { deskripsi: deskripsi.toString() })
});
    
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