import type {Profile } from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllProfile = async () : Promise<{Profile:Profile[], total: number } > => {
    const Profile = await prisma.profile.findMany({
      where:{ deletedAt: null }
    })
    const total = Profile.length
    

    return { Profile : Profile , total}
}

export const getProfileById = async (id: string) => { const numId = parseInt(id); 

const profile = await prisma.profile.findUnique({
  where: {id : numId,
          deletedAt: null
  }
})

    if (!profile) {
     throw new Error ('Profile tidak ditemukan')
    }

return profile
}

export const searchProfile = async (name? : string,) => {
    const allUsers = await prisma.profile.findMany({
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

export const createProfile = async (data: {name: string, gender: string, address: string, profile_picture_url: string, userId: number}) : Promise<Profile> => {
      return await prisma.profile.create({ data:{
        name: data.name,
        gender: data.gender,
        address: data.address,
        profile_picture_url: data.profile_picture_url,
        userId: data.userId,
        deletedAt: null },
        
       })
}

export const updateProfile = async (id: string, data : Partial<Profile>) => {
    await getProfileById(id)

    const numid = parseInt(id);

    return prisma.profile.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteProfile = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.profile.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}