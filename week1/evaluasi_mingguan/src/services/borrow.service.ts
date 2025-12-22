import type { Prisma, Borrow} from "../generated/client"
import * as borrowRepo from "../repository/borrow.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    userId?: number,
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface BorrowListRespone{
    borrow:Borrow[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllBorrow = async (params: FindAllParams) : Promise<BorrowListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.BorrowWhereInput = {
      deletedAt : null
    }

    if (search?.userId){whereClause.userId = search.userId}
  

    const sortCriteria :  Prisma.BorrowOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const borrow = await borrowRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await borrowRepo.countAll(whereClause)


    return { 
      borrow,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getBorrowById = async (id: string) : Promise<Borrow>=> {  
const numId = parseInt (id)


const borrow = await borrowRepo.findById(numId)
    if (!borrow) {
     throw new Error ('Borrow tidak ditemukan')
    }

return borrow
}


export const createBorrow = async (data: { 
  tanggal_Pinjam: Date; 
  tanggal_Pengembalian?: Date 
}) : Promise<Borrow> => {
      return await borrowRepo.create(data)
}


export const updateBorrow = async (id: string, data : Partial<Borrow>) : Promise<Borrow> => {
  await getBorrowById(id)

  const numId = parseInt(id)

  return await borrowRepo.update(numId, data)
}

export const deleteBorrow = async (id: string) => {
const numId = parseInt (id)

    return await borrowRepo.softdelete(numId)
}