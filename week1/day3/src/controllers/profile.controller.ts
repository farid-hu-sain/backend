import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createProfile, deleteProfile, getAllProfile, getProfileById, searchProfile, updateProfile } from "../services/profile.service"



export const getAllProfileHandler =  async (_req: Request, res: Response) => {
    const { Profile, total} = await getAllProfile()

    successResponse(
        res,
        'Profile berhasil ditambahkan',
        {
                jumlah: total,
                data: Profile
        }
    )
    
}

export const getProfileByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const product = await getProfileById(req.params.id)
    

    successResponse(
      res,
      "profile sudah diambil",
      product
   )
}

export const searchProfileHandler = async (req: Request, res: Response) => {
  const { name} = req.query;

  const result = await searchProfile(name?.toString(), )
  
  res.json({
    success: true,
    filtered_result: result
  });
}

export const createProfileHandler = async (req: Request, res: Response ) => {
const { name, gender, address, profile_picture_url, userId   } = req.body
    const data = {
      name : String(name),
      gender : String(gender), 
      address : String(address),
      profile_picture_url : String(profile_picture_url),
      userId: Number(userId)
    }

    const profile = await createProfile(data)

  successResponse(
    res,
    "profile berhasil ditambakan",
    profile,
    null,
    201
  )

}

export const updateProfileHandler = async (req: Request, res: Response) => {
  const product = updateProfile(req.params.id!, req.body)

  successResponse(
    res,
    "profile berhasil di update",
    product
  );
}

export const removeProfileHandler =  (req: Request, res: Response) => {
  const deleted = deleteProfile(req.params.id!)

  res.json({
    success: true,
    message: "Profile berhasil dihapus",
    data: deleted
  });
}