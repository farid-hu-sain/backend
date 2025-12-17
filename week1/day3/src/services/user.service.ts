import type { User} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllUsers = async () : Promise<{User:User[], total: number } > => {
    const User = await prisma.user.findMany({
      where:{ deletedAt: null }
    })
    const total = User.length
    

    return { User : User , total}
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

export const searchUser = async (username? : string,) => {
    const allUsers = await prisma.user.findMany({
      where: {deletedAt: null}
    })
    
    let result = allUsers
      if (username) {
        result = result.filter(p => 
          p.username.toLowerCase().includes((username as string).toLowerCase())
        );
      }

    return result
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