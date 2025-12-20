import type { Prisma, Category} from "../generated/client"
import * as categoryRepo from "../repository/category.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    name?: string
  }
  sortBy?: string
  sortCategory?: "asc" | "desc"
}

interface CategoryListRespone{
    categoryItems:Category[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllCategory = async (params: FindAllParams) : Promise<CategoryListRespone> => {
    const { page, limit, search, sortBy, sortCategory} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.CategoryWhereInput = {
      deletedAt : null
    }

    if (search?.name){whereClause.name = { contains: search.name, mode: "insensitive"}}
   

    const sortCriteria :  Prisma.CategoryOrderByWithRelationInput = sortBy ? { [sortBy] : sortCategory || "desc" } : {createdAt: "desc"}

    const categoryItems = await categoryRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await categoryRepo.countAll(whereClause)


    return { 
      categoryItems,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getCategoryById = async (id: string) : Promise<Category>=> {  
const numId = parseInt (id)


const categoryItems = await categoryRepo.findById(numId)
    if (!categoryItems) {
     throw new Error ('Category tidak ditemukan')
    }

return categoryItems
}


export const createCategory = async (data: Prisma.CategoryCreateInput) : Promise<Category> => {
  return await categoryRepo.create(data);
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