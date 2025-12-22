import type { Prisma, Category} from "../generated/client"
import * as categoryRepo from "../repository/category.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    nama?: string,
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface CategoryListRespone{
    category:Category[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllCategory = async (params: FindAllParams) : Promise<CategoryListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.CategoryWhereInput = {
      deletedAt : null
    }

    if (search?.nama){whereClause.nama = { contains: search.nama, mode: "insensitive"}}


    const sortCriteria :  Prisma.CategoryOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const category = await categoryRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await categoryRepo.countAll(whereClause)


    return { 
      category,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getCategoryById = async (id: string) : Promise<Category>=> {  
const numId = parseInt (id)


const category = await categoryRepo.findById(numId)
    if (!category) {
     throw new Error ('Category tidak ditemukan')
    }

return category
}


export const createCategory = async (data: Prisma.CategoryCreateInput) : Promise<Category> => {
      return await categoryRepo.create(data)
}


export const updateCategory = async (id: string, data : Partial<Category>) : Promise<Category> => {
  await getCategoryById(id)

  const numId = parseInt(id)

  return await categoryRepo.update(numId, data)
}

export const deleteCategory = async (id: string) => {
const numId = parseInt (id)

    return await categoryRepo.softdelete(numId)
}