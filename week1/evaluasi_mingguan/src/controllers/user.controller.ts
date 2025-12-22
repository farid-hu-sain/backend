import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { createUser, deleteUser, getAllUser, getUserById, updateUser } from "../services/user.service"


export const getAllUserHandler =  async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllUser({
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
        'buku berhasil ditambahkan',
        result.user,
        pagination
    )
    
}

export const getUserByIdHandler = async (req: Request, res: Response) => {
    if (!req.params.id) {
       throw new Error('tidak ada param')
    }

    const user = await getUserById(req.params.id)
    

    successResponse(
      res,
      "user sudah diambil",
      user
   )
}

export const createUserHandler = async (req: Request, res: Response ) => {


    const { username, email, password_hash, role} = req.body
    const data = {
      username : username.toString(),
      email : email.toString(), 
      password_hash : password_hash.toString(),
      role : role.toString(), 
    }

    const user = await createUser(data)

  successResponse(
    res,
    "user berhasil ditambakan",
    user,
    null,
    201
  )

}

export const updateUserHandler = async (req: Request, res: Response) => {
  const user = updateUser(req.params.id!, req.body)

  successResponse(
    res,
    "user berhasil di update",
    user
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