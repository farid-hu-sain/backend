import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createUser, deleteUser, getAllUsers, getUserById, searchUser, updateUser } from "../services/user.service"


export const getAllUsersHandler =  async (_req: Request, res: Response) => {
    const { User, total} = await getAllUsers()

    successResponse(
        res,
        'User berhasil ditambahkan',
        {
                jumlah: total,
                data: User
        }
    )
    
}

export const getUserByIdHandler = async (req: Request, res: Response) => {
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

export const searchUserHandler = async (req: Request, res: Response) => {
  const { name} = req.query;

  const result = await searchUser(name?.toString(), )
  
  res.json({
    success: true,
    filtered_result: result
  });
}

export const createUserHandler = async (req: Request, res: Response ) => {
const { username, email, password_hash   } = req.body
    const data = {
      username : username.toString(),
      email : email.toString(), 
      password_hash : password_hash.toString()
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

export const updateUserHandler = async (req: Request, res: Response) => {
  const product = updateUser(req.params.id!, req.body)

  successResponse(
    res,
    "user berhasil di update",
    product
  );
}

export const removeUserHandler =  (req: Request, res: Response) => {
  const deleted = deleteUser(req.params.id!)

  res.json({
    success: true,
    message: "User berhasil dihapus",
    data: deleted
  });
}