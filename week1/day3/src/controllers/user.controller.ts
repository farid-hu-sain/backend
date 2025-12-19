import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../services/user.service"


export const getAllUsersHandler =  async ( req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' || 'desc') || 'desc'

    const result = await getAllUsers({
      page,
      limit,
      search,
      sortBy,
      sortOrder
    })

    const pagination = {
      page: result.currentPage,
      limit,
      total: result.total,
      totalPages: result.totalPages
    }

    successResponse(
        res,
        'User berhasil ditambahkan',
        result.user,
        pagination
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