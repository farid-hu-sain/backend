import type { Users} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllUsers = async () : Promise<{Users:Users[], total: number } > => {
    const Users = await prisma.users.findMany({
      where:{ deletedAt: null }
    })
    const total = Users.length
    

    return { Users : Users , total}
}

export const getUserById = async (id: string) => { const numId = parseInt(id); 

const user = await prisma.users.findUnique({
  where: {id : numId,
          deletedAt: null
  },
  include: { category: true}
})

    if (!user) {
     throw new Error ('User tidak ditemukan')
    }

return user
}

export const searchUser = async (name? : string, min_age? : number, max_age? : number) => {
    const allUsers = await prisma.users.findMany({
      where: {deletedAt: null}
    })
    
    let result = allUsers
      if (name) {
        result = result.filter(p => 
          p.nama.toLowerCase().includes((name as string).toLowerCase())
        );
      }
    
      if (max_age) {
        result = result.filter(p => p.umur <= Number(max_age));
      }
    
      if (min_age) {
        result = result.filter(p => p.umur >= Number (min_age))
      }
    return result
}

export const createUser = async (data: {nama: string, asal: string, pekerjaan: string, umur: number, categoryId?: number}) : Promise<Users> => {
      return await prisma.users.create({ data:{
        nama: data.nama,
        asal: data.asal,
        pekerjaan: data.pekerjaan,
        umur: data.umur,
        categoryId: data.categoryId ?? null,
        deletedAt: new Date() },
        
       })
}

export const updateUser = async (id: string, data : Partial<Users>) => {
    await getUserById(id)

    const numid = parseInt(id);

    return prisma.users.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteUser = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.users.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}