
import type { Category } from '../generated/client';
import { getPrisma } from '../prisma';

const prisma = getPrisma()


interface FindAllParams {
  page: number
  limit: number
  search?: {
    name?: string,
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



// Get All Categories
export const getAllCategories = async (params: FindAllParams) : Promise<CategoryListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params
    const skip = (page - 1 ) * limit
    const whereClause : any = {
      deletedAt : null
    }

    if (search?.name){whereClause.name = { contains: search.name, mode: "intensive"}}

    const category = await prisma.category.findMany({
      skip: skip,
      take: limit,
      where: whereClause,
      orderBy: sortBy? { [sortBy] : sortOrder || "desc"} : { createdAt : "desc"}
    })
    const total = await prisma.product.count({
      where: whereClause
    })

    return { 
      category,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


// Get Category by ID
export const getCategoryById = async (id: string) => { 
    const numId = parseInt(id)

    return await prisma.category.findUnique({
        where: { 
            id: numId,
            deletedAt: null }
    })
};


export const createCategory = async (name: string,) => {
    const isExist = await prisma.category.findUnique({ where: { name } });
    if (isExist) throw new Error("Nama kategori sudah ada");
    
    return await prisma.category.create({ data: { name } });
};


export const searchCategory = async (name? : string) => {
    const allCategory = await prisma.category.findMany({
        where: {deletedAt: null}
    })
    let result = allCategory
    
      if (name) {
        result = result.filter(p => 
          p.name.toLowerCase().includes((name as string).toLowerCase())
        );
      }   
    return result
}


export const deleteCategory = async (id: string) => {
    const numId = parseInt(id);

    return await prisma.category.delete({
        where: {id: numId,
            deletedAt: null
        }
    })

};


