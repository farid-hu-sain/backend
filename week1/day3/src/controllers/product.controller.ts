import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createUser, deleteUser, getAllUsers, getUserById, searchUser, updateUser } from "../services/product.service"


export const getAll =  async (_req: Request, res: Response) => {
    const { Users, total} = await getAllUsers()

    successResponse(
        res,
        'User berhasil ditambahkan',
        {
                jumlah: total,
                data: Users
        }
    )
    
}

export const getByID = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const product = await getUserById(req.params.id)
    

    successResponse(
      res,
      "user sudah diambil",
      product
   )
}

export const searchUserByAge = async (req: Request, res: Response) => {
  const { name, max_age, min_age } = req.query;

  const result = await searchUser(name?.toString(), Number(max_age), Number(min_age))
  
  res.json({
    success: true,
    filtered_result: result
  });
}

export const createNewUser = async (req: Request, res: Response ) => {
const { nama, asal, pekerjaan, umur, categoryId } = req.body
    const data = {
      nama : nama.toString(),
      asal : asal.toString(), 
      pekerjaan : pekerjaan.toString(), 
      umur : Number(umur),
      categoryId: Number(categoryId)
    }

    const users = await createUser(data)

  successResponse(
    res,
    "user berhasil ditambakan",
    users,
    null,
    201
  )

}

export const update = async (req: Request, res: Response) => {
  const product = updateUser(req.params.id!, req.body)

  successResponse(
    res,
    "user berhasil di update",
    product
  );
}

export const remove =  (req: Request, res: Response) => {
  const deleted = deleteUser(req.params.id!)

  res.json({
    success: true,
    message: "User berhasil dihapus",
    data: deleted
  });
}