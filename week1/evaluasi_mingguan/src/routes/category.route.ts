import { Router } from "express"
import { createCategoryHandler, getAllCategoriesHandler, getCategoryByIdHandler, removeCategoryHandler, searchCategoryHandler } from "../controllers/category.controller"
import { createCategoryValidation, getCategoryByIdValidation } from "../middlewares/category.validation"
import { validate } from "../utils/validator"


const router2 = Router()

router2.get('/', getAllCategoriesHandler)

router2.get('/:id', validate(getCategoryByIdValidation), getCategoryByIdHandler)

router2.get('/:search', searchCategoryHandler)

router2.post('/', validate(createCategoryValidation), createCategoryHandler)

router2.delete('/:id', removeCategoryHandler)

export default router2