import type { Prisma, User} from "../generated/client"
import * as userRepo from "../repository/user.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    username?: string,
    emai?: string
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface UserListRespone{
    user:User[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllUser = async (params: FindAllParams) : Promise<UserListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.UserWhereInput = {
      deletedAt : null
    }

    if (search?.username){whereClause.username = { contains: search.username, mode: "insensitive"}}
    if (search?.emai){whereClause.email = { contains: search.emai, mode: "insensitive"}}

    const sortCriteria :  Prisma.UserOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const user = await userRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await userRepo.countAll(whereClause)


    return { 
      user,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getUserById = async (id: string) : Promise<User>=> {  
const numId = parseInt (id)


const user = await userRepo.findById(numId)
    if (!user) {
     throw new Error ('user tidak ditemukan')
    }

return user
}


export const createUser = async (data: {username: string,email:string, password_hash: string, role: string}) : Promise<User> => {
      return await userRepo.create(data)
}


export const updateUser = async (id: string, data : Partial<User>) : Promise<User> => {
  await getUserById(id)

  const numId = parseInt(id)

  return await userRepo.update(numId, data)
}

export const deleteUser = async (id: string) => {
const numId = parseInt (id)

    return await userRepo.softdelete(numId)
}