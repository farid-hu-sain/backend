import { Router } from "express"
import { createUserHandler, getAllUserHandler, getUserByIdHandler, removeUserHandler, updateUserHandler } from "../controllers/user.controller"
import {  createUserValidation, getUserByIdValidation} from "../middlewares/user.validation"
import { validate } from "../utils/validator"
import { AdminOnly, authenticate } from "../middlewares/auth.middleware"

const router = Router()

router.get('/', authenticate, AdminOnly, getAllUserHandler)

router.get('/:id',authenticate, validate(getUserByIdValidation), getUserByIdHandler)


router.post('/',authenticate, AdminOnly , validate(createUserValidation), createUserHandler)

router.put('/:id',authenticate, updateUserHandler)

router.delete('/:id',authenticate, removeUserHandler)

export default router