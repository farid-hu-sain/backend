import { Router } from "express"
import { createCategoryHandler, getAllCategoryHandler, getCategoryByIdHandler, removeCategoryHandler } from "../controllers/category.controller"
import { createCategoryValidation, getCategoryByIdValidation } from "../middlewares/category.validation"
import { validate } from "../utils/validator"
import { AdminOnly, authenticate } from "../middlewares/auth.middleware"


const router2 = Router()

router2.get('/', getAllCategoryHandler)

router2.get('/:id', validate(getCategoryByIdValidation), getCategoryByIdHandler)


router2.post('/', authenticate, AdminOnly, validate(createCategoryValidation), createCategoryHandler)

router2.delete('/:id', authenticate, AdminOnly, removeCategoryHandler)

export default router2