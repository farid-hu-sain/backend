import { Router } from "express"
import { createBookHandler, getAllBooksHandler, getBookByIdHandler, removeBookHandler, searchBookHandler, updateBookHandler } from "../controllers/book.controller"
import {  createBookValidation, getBookByIdValidation, validate } from "../middlewares/book.validation"


const router = Router()

router.get('/', getAllBooksHandler)

router.get('/:id', validate(getBookByIdValidation), getBookByIdHandler)

router.get('/:search', searchBookHandler)

router.post('/', validate(createBookValidation), createBookHandler)

router.put('/:id', updateBookHandler)

router.delete('/:id', removeBookHandler)

export default router