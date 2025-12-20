import type { Prisma, Product} from "../generated/client"
import * as productRepo from "../repository/product.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    name?: string,
    max_price?: number,
    min_price?: number
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface ProductListRespone{
    product:Product[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllProduct = async (params: FindAllParams) : Promise<ProductListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.ProductWhereInput = {
      deletedAt : null
    }

    if (search?.name){whereClause.name = { contains: search.name, mode: "insensitive"}}
    if (search?.min_price) {whereClause.price = { gte : search.min_price}}
    if (search?.max_price) {whereClause.price = {lte : search.max_price}}

    const sortCriteria :  Prisma.ProductOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const product = await productRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await productRepo.countAll(whereClause)


    return { 
      product,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getProductById = async (id: string) : Promise<Product>=> {  
const numId = parseInt (id)


const product = await productRepo.findById(numId)
    if (!product) {
     throw new Error ('Product tidak ditemukan')
    }

return product
}


export const createProduct = async (data: {name: string, description: string, price: number, stock: number, image: string}) : Promise<Product> => {
      return await productRepo.create(data)
}


export const updateProduct = async (id: string, data : Partial<Product>) : Promise<Product> => {
  await getProductById(id)

  const numId = parseInt(id)

  return await productRepo.update(numId, data)
}

export const deleteProduct = async (id: string) => {
const numId = parseInt (id)

    return await productRepo.softdelete(numId)
}