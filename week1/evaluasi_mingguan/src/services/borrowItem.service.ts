import type { Prisma, BorrowItem} from "../generated/client"
import * as borrowItemRepo from "../repository/borrowItem.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    bookId?: number,
    borrowId?: number
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface BorrowItemListRespone{
    borrowItem:BorrowItem[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllBorrowItem = async (params: FindAllParams) : Promise<BorrowItemListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.BorrowItemWhereInput = {
      deletedAt : null
    }

   if (search?.bookId){whereClause.bookId = search.bookId}
   if (search?.borrowId){whereClause.borrowId = search.borrowId}

    const sortCriteria :  Prisma.BorrowItemOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const borrowItem = await borrowItemRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await borrowItemRepo.countAll(whereClause)


    return { 
      borrowItem,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getBorrowItemById = async (id: string) : Promise<BorrowItem>=> {  
const numId = parseInt (id)


const borrowItem = await borrowItemRepo.findById(numId)
    if (!borrowItem) {
     throw new Error ('BorrowItem tidak ditemukan')
    }

return borrowItem
}


export const createBorrowItem = async (data: Prisma.BorrowItemCreateInput) : Promise<BorrowItem> => {
      return await borrowItemRepo.create(data)
}


export const updateBorrowItem = async (id: string, data : Partial<BorrowItem>) : Promise<BorrowItem> => {
  await getBorrowItemById(id)

  const numId = parseInt(id)

  return await borrowItemRepo.update(numId, data)
}

export const deleteBorrowItem = async (id: string) => {
const numId = parseInt (id)

    return await borrowItemRepo.softdelete(numId)
}