import { Router } from "express"
import { createBorrowItemHandler, getAllBorrowItemHandler, getBorrowItemByIdHandler, removeBorrowItemHandler, updateBorrowItemHandler } from "../controllers/borrowItem.controller"
import {  createBorrowItemValidation, getBorrowItemByIdValidation} from "../middlewares/borrowItem.validation"
import { validate } from "../utils/validator"
import { authenticate, AdminOnly, memberOnly } from "../middlewares/auth.middleware"

const router = Router()

router.get('/', authenticate, AdminOnly, getAllBorrowItemHandler)

router.get('/:id',authenticate, memberOnly, validate(getBorrowItemByIdValidation), getBorrowItemByIdHandler)


router.post('/',authenticate, validate(createBorrowItemValidation), createBorrowItemHandler)

router.put('/:id',authenticate, updateBorrowItemHandler)

router.delete('/:id',authenticate, AdminOnly, removeBorrowItemHandler)

export default router