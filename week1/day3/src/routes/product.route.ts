import { Router } from "express"
import { createProductValidation, getProductByIdValidation } from "../middlewares/product.validation";
import { createProductHandler, getAllProductHandler, getProductByIdHandler, removeProductHandler, searchProductHandler, updateProductHandler } from "../controllers/product.controller";

import { validate } from "../utils/validator";
import { authenticate } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";


const router = Router()

router.get('/', getAllProductHandler)

router.get('/:id',validate(getProductByIdValidation), getProductByIdHandler);

router.get('/search', searchProductHandler);

router.post('/',authenticate, upload.single("image"), validate(createProductValidation), createProductHandler);

router.put('/:id', updateProductHandler)

router.delete('/:id', removeProductHandler);

export default router