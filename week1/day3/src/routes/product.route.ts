import { Router } from "express"
import { createProductValidation, getProductByIdValidation } from "../middlewares/product.validation";
import { ProductController } from "../controllers/product.controller";

import { validate } from "../utils/validator";
import { authenticate } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";
import { ProductRepository } from "../repository/product.repository";
import prismaIntance from "../prisma";
import { ProductService } from "../services/product.service";


const router = Router()
const repo = new ProductRepository(prismaIntance)
const service = new ProductService(repo)
const controller = new ProductController(service)


router.get('/', controller.getAllProductHandler)
router.get('/stats', controller.getstats)

router.get('/:id',validate(getProductByIdValidation), controller.getProductByIdHandler);

router.post('/',authenticate, upload.single("image"), validate(createProductValidation), controller.createProductHandler);

router.put('/:id', controller.updateProductHandler)

router.delete('/:id', controller.deleteProductHandler);



export default router