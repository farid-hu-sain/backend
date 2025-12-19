import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createProduct, deleteProduct, getAllProduct, getProductById, updateProduct } from "../services/product.service"


export const getAllProductHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllProduct({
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
        'Product berhasil ditambahkan',
        result.product,
        pagination
    )
    
}

export const getProductByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const product = await getProductById(req.params.id)
    

    successResponse(
      res,
      "product sudah diambil",
      product
   )
}

export const createProductHandler = async (req: Request, res: Response ) => {
  const file = req.file
  if (!file)throw new Error ('Image is required')
  const imageUrl = `/public/upload${file.filename}`

    const { name, description, price, stock} = req.body
    const data = {
      name : name.toString(),
      description : description.toString(), 
      price : Number(price),
      stock : Number(stock),
      image: imageUrl
    }

    const users = await createProduct(data)

  successResponse(
    res,
    "product berhasil ditambakan",
    users,
    null,
    201
  )

}

export const updateProductHandler = async (req: Request, res: Response) => {
  const product = updateProduct(req.params.id!, req.body)

  successResponse(
    res,
    "product berhasil di update",
    product
  );
}

export const removeProductHandler =  (req: Request, res: Response) => {
  const deleted = deleteProduct(req.params.id!)

  res.json({
    success: true,
    message: "Product berhasil dihapus",
    data: deleted
  });
}