import { Router } from "express"
import { createCategoryHandler, getAllCategoriesHandler, getCategoryByIdHandler, removeCategoryHandler, searchCategoryHandler } from "../controllers/category.controller";
import { validate } from "../utils/validator";
import { createCategoryValidation, getCategoryByIdValidation } from "../middlewares/category.validation";

const router = Router()

router.get('/', getAllCategoriesHandler)

router.get('/:id',validate(getCategoryByIdValidation), getCategoryByIdHandler);


router.get('/search', searchCategoryHandler);


router.post('/', validate(createCategoryValidation), createCategoryHandler);

router.delete('/:id', removeCategoryHandler);

export default router