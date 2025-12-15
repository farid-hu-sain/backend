import { Router } from "express"
import { createProductValidation, getProductByIdValidation } from "../middlewares/product.validation";
import { createProductHandler, getAllProductHandler, getProductByIdHandler, removeProductHandler, searchProductHandler, updateProductHandler } from "../controllers/product.controller";

import { validate } from "../utils/validator";


const router = Router()

router.get('/', getAllProductHandler)

router.get('/:id',validate(getProductByIdValidation), getProductByIdHandler);


router.get('/search', searchProductHandler);


router.post('/', validate(createProductValidation), createProductHandler);

router.post('/:id', updateProductHandler)

router.delete('/:id', removeProductHandler);

export default router