import type { Product} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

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
    
    const whereClause : any = {
      deletedAt : null
    }

    if (search?.name){whereClause.name = { contains: search.name, mode: "intensive"}}
    if (search?.min_price) {whereClause.min_price = { gte : search.min_price}}
    if (search?.max_price) {whereClause.max_price = {lte : search.max_price}}



    const product = await prisma.product.findMany({
      skip: skip,
      take: limit,
      where: whereClause,
      orderBy: sortBy? { [sortBy] : sortOrder || "desc"} : { createdAt : "desc"},
      include: { category: true}
    })
    const total = await prisma.product.count({
      where: whereClause
    })


    return { 
      product,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}

export const getProductById = async (id: string) => { const numId = parseInt(id); 

const product = await prisma.product.findUnique({
  where: {id : numId,
          deletedAt: null
  }
})

    if (!product) {
     throw new Error ('Product tidak ditemukan')
    }

return product
}


export const createProduct = async (data: {name: string, description: string, price: number, stock: number, image: string}) : Promise<Product> => {
      return await prisma.product.create({ data:{
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        image: data.image},
       })
}

export const updateProduct = async (id: string, data : Partial<Product>) => {
    await getProductById(id)

    const numid = parseInt(id);

    return prisma.product.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteProduct = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.product.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}