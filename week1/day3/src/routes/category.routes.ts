import { Router } from "express"
import { createProductValidation, getProductByIdValidation,  } from "../middlewares/product.validation";
import { createCategoryHandler, getAllCategoriesHandler, getCategoryByIdHandler, removeCategoryHandler, searchCategoryHandler } from "../controllers/category.controller";
import { validate } from "../utils/validator";

const router2 = Router()

router2.get('/', getAllCategoriesHandler)

router2.get('/:id',validate(getProductByIdValidation), getCategoryByIdHandler);


router2.get('/search', searchCategoryHandler);


router2.post('/', validate(createProductValidation), createCategoryHandler);

router2.delete('/:id', removeCategoryHandler);

export default router2