import { Router } from "express"
import { createBorrowHandler, getAllBorrowHandler, getBorrowByIdHandler, removeBorrowHandler, updateBorrowHandler } from "../controllers/borrow.controller"
import {  createBorrowValidation, getBorrowByIdValidation} from "../middlewares/borrow.validation"
import { validate } from "../utils/validator"
import { AdminOnly, authenticate, memberOnly } from "../middlewares/auth.middleware"

const router = Router()

router.get('/', authenticate, AdminOnly, getAllBorrowHandler)

router.get('/:id', authenticate, AdminOnly, validate(getBorrowByIdValidation), getBorrowByIdHandler)


router.post('/', authenticate, memberOnly, createBorrowHandler)

router.put('/:id', authenticate, updateBorrowHandler)

router.delete('/:id', authenticate, removeBorrowHandler)

export default router