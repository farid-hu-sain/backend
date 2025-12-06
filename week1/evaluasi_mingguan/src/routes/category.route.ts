import { Router } from "express"
import {  createBookValidation, getBookByIdValidation, validate } from "../middlewares/book.validation"
import { createCategoryHandler, getAllCategoriesHandler, getCategoryByIdHandler, removeCategoryHandler, searchCategoryHandler, updateCategoryHandler } from "../controllers/category.controller"


const router2 = Router()

router2.get('/', getAllCategoriesHandler)

router2.get('/:id', validate(getBookByIdValidation), getCategoryByIdHandler)

router2.get('/:search', searchCategoryHandler)

router2.post('/', validate(createBookValidation), createCategoryHandler)

router2.put('/:id', updateCategoryHandler)

router2.delete('/:id', removeCategoryHandler)

export default router2