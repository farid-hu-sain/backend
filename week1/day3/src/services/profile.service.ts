import type { Prisma, Profile} from "../generated/client"
import * as profileRepo from "../repository/profile.repository"

interface FindAllParams {
  page: number
  limit: number
  search?: {
    name?: string,
    gender?: string
  }
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

interface ProfileListRespone{
    profile:Profile[], 
    total: number, 
    totalPages: number, 
    currentPage: number 
}


export const getAllProfile = async (params: FindAllParams) : Promise<ProfileListRespone> => {
    const { page, limit, search, sortBy, sortOrder} = params

    const skip = (page - 1 ) * limit
    
    const whereClause : Prisma.ProfileWhereInput = {
      deletedAt : null
    }

    if (search?.name){whereClause.name = { contains: search.name, mode: "insensitive"}}
    if (search?.gender){whereClause.gender = { contains: search.gender, mode: "insensitive"}}
  

    const sortCriteria :  Prisma.ProfileOrderByWithRelationInput = sortBy ? { [sortBy] : sortOrder || "desc" } : {createdAt: "desc"}

    const profile = await profileRepo.list(skip, limit, whereClause, sortCriteria)
    
    const total = await profileRepo.countAll(whereClause)


    return { 
      profile,
      total, 
      totalPages: Math.ceil( total/limit), 
      currentPage: page }
}


export const getProfileById = async (id: string) : Promise<Profile>=> {  
const numId = parseInt (id)


const profile = await profileRepo.findById(numId)
    if (!profile) {
     throw new Error ('Profile tidak ditemukan')
    }

return profile
}


export const createProfile = async (data: {name: string, gender: string, address: string, profile_picture_url: string, user: { connect: { id: number } };}) : Promise<Profile> => {
      return await profileRepo.create(data)
}


export const updateProfile = async (id: string, data : Partial<Profile>) : Promise<Profile> => {
  await getProfileById(id)

  const numId = parseInt(id)

  return await profileRepo.update(numId, data)
}

export const deleteProfile = async (id: string) => {
const numId = parseInt (id)

    return await profileRepo.softdelete(numId)
}