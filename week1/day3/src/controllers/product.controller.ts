import type { Request, Response } from "express"
import { errorResponse, successResponse } from "../utils/response"
import { createUser, deleteUser, getAllUsers, getUserById, searchUser, updateUser } from "../services/product.service"

export const getAll =  (_req: Request, res: Response) => {
    const {users, total} = getAllUsers()

    successResponse(
        res,
        'User berhasil ditambahkan',
        {
                jumlah: total,
                data: users
        }
    )
}

export const getByID = (req: Request, res: Response) => {
    if (!req.params.id) {
        return errorResponse(
          res,
          "parameternya tidak ada"
        )
    }

    const product = getUserById(req.params.id)
    

    successResponse(
      res,
      "user sudah diambil",
      product
   )
}

export const searchUserByAge = (req: Request, res: Response) => {
  const { name, max_age, min_age } = req.query;

  const result = searchUser(name?.toString(), max_age?.toString(), min_age?.toString())

  res.json({
    success: true,
    filtered_result: result
  });
}

export const createNewUser = (req: Request, res: Response ) => {
const { nama, asal, pekerjaan, umur } = req.body

    const users = createUser(nama, asal, pekerjaan, umur)

  successResponse(
    res,
    "user berhasil ditambakan",
    users,
    null,
    201
  )

}

export const update = (req: Request, res: Response) => {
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
    data: deleted[0]
  });
}