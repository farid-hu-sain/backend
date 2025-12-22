import { Router } from "express"
import { createBookHandler, getAllBookHandler, getBookByIdHandler, removeBookHandler, updateBookHandler } from "../controllers/book.controller"
import {  createBookValidation, getBookByIdValidation} from "../middlewares/book.validation"
import { validate } from "../utils/validator"
import { authenticate, AdminOnly } from "../middlewares/auth.middleware"
import { upload } from "../middlewares/upload.middleware"

const router = Router()

router.get('/', getAllBookHandler)
router.get('/:id', validate(getBookByIdValidation), getBookByIdHandler)


router.post('/', authenticate,upload.single("image") , AdminOnly, validate(createBookValidation), createBookHandler)
router.put('/:id', authenticate, AdminOnly,  updateBookHandler)
router.delete('/:id', authenticate, AdminOnly, removeBookHandler)

export default router