import type { Request, Response } from "express"
import { errorResponse, successResponse } from "../utils/response"
import { createProduct, deleteProduct, getAllProducts, getProductById, searchProduct, updateProduct } from "../services/product.service"

export const getAll =  (_req: Request, res: Response) => {
    const {products, total} = getAllProducts()

    successResponse(
        res,
        'Produk berhasil ditambahkan',
        {
                jumlah: total,
                data: products
        }
    )
}

export const getByID = (req: Request, res: Response) => {
    if (!req.params.id) {
        return errorResponse(
          res,
          "parameternya tidak ada"
        )
    }

    const product = getProductById(req.params.id)
    

    successResponse(
      res,
      "produk sudah diambil",
      product
   )
}

export const search = (req: Request, res: Response) => {
  const { name, max_price, min_price } = req.query;

  const result = searchProduct(name?.toString(), max_price?.toString(), min_price?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}

export const create = (req: Request, res: Response ) => {
const { nama, deskripsi, harga } = req.body

    const products = createProduct(nama, deskripsi, harga)

  successResponse(
    res,
    "produk berhasil ditambakan",
    products,
    null,
    201
  )

}

export const update = (req: Request, res: Response) => {
  const product = updateProduct(req.params.id!, req.body)

  successResponse(
    res,
    "produk berhasil di update",
    product
  );
}

export const remove =  (req: Request, res: Response) => {
  const deleted = deleteProduct(req.params.id!)

  res.json({
    success: true,
    message: "Produk berhasil dihapus",
    data: deleted[0]
  });
}