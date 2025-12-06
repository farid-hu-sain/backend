import type { Request, Response } from "express";
import { getAllCategories, getCategoryById, createCategory, deleteCategory } from "../services/category.service";
import { errorResponse, successResponse } from "../utils/response";

export const getA =  (req: Request, res: Response) => {
    const {categories, total} = getAllCategories()

    successResponse(
        res,
        'User berhasil ditambahkan',
        {
                jumlah: total,
                data: categories
        }
    )
}

export const getByI = (req: Request, res: Response) => {
    if (!req.params.id) {
        return errorResponse(
            res,
            "paramternya tidak ada"
        )
    }

    const category = getCategoryById(req.params.id)

    successResponse(
        res,
        "Kategori sudah diambil",
        category
    )
}

// tanyakan besok
export const createCa = (req: Request, res: Response ) => {
const { nama, asal, pekerjaan, umur } = req.body

    const category = createCategory(nama, asal, umur)

  successResponse(
    res,
    "Kategori berhasil ditambakan",
    category,
    null,
    201
  )

}

// tanyakan besok
export const removeCate =  (req: Request, res: Response) => {
  const deleted = deleteCategory(req.params.id!)

  res.json({
    success: true,
    message: "User berhasil dihapus",
    data: deleted[0]
  });
}