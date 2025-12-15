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

export const searchUser = async (name? : string,) => {
    const allUsers = await prisma.user.findMany({
      where: {deletedAt: null}
    })
    
    let result = allUsers
      if (name) {
        result = result.filter(p => 
          p.name.toLowerCase().includes((name as string).toLowerCase())
        );
      }

    return result
}

export const createUser = async (data: {name: string, email: string, password_hash: string}) : Promise<User> => {
      return await prisma.user.create({ data:{
        name: data.name,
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