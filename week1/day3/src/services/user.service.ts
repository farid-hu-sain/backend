import type { User} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()


interface FindAllParams {
  page: number
  limit: number
  search?: {
    username?: string,
    email?: string,
    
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


export const getAllUsers = async (params: FindAllParams) : Promise<UserListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1) * limit

    const whereClause : any = {
      deletedAt : null
    }

    if (search?.username) {whereClause.username = {contains : search.username, mode: "intensive" }}
    if (search?.email) {whereClause.email = {contains: search.email, mode: "intensive" }} 

    const user = await prisma.user.findMany({
      skip: skip,
      take: limit,
      where: whereClause,
      orderBy: sortBy? { [sortBy] : sortOrder || "desc"} : { createdAt : "desc"},
      include: {
        profile: true,
        orders: true
      }
    })

    const total = await prisma.user.count({
      where: whereClause
    })
    
    return {  
      user,
      total,
      totalPages: Math.ceil(total/limit),
      currentPage: page
    }
}

export const getUserById = async (id: string) => { const numId = parseInt(id); 

const user = await prisma.user.findUnique({
  where: {id : numId,
          deletedAt: null
  }
})

    if (!user) {
     throw new Error ('User tidak ditemukan')
    }

return user
}


export const createUser = async (data: {username: string, email: string, password_hash: string}) : Promise<User> => {
      return await prisma.user.create({ data:{
        username: data.username,
        email: data.email,
        password_hash: data.password_hash,
        deletedAt: null },
        
       })
}

export const updateUser = async (id: string, data : Partial<User>) => {
    await getUserById(id)

    const numid = parseInt(id);

    return prisma.user.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteUser = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.user.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}