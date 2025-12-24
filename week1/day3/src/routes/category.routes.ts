import { Router } from "express"
import { CategoryController } from "../controllers/category.controller";
import { validate } from "../utils/validator";
import { createCategoryValidation, getCategoryByIdValidation } from "../middlewares/category.validation";
import { CategoryRepository } from "../repository/category.repository";
import { CategoryService } from "../services/category.service";
import prismaIntance from "../prisma";

const repo = new CategoryRepository(prismaIntance)
const service = new CategoryService(repo)
const controller = new CategoryController(service)


const router = Router()

router.get('/', controller.getAllCategoryHandler)
router.get('/stats', controller.getstats)
router.get('/:id',validate(getCategoryByIdValidation), controller.getCategoryByIdHandler);

router.post('/', validate(createCategoryValidation), controller.createCategoryHandler);

router.post('/:id', controller.updateCategoryHandler)

router.delete('/:id', controller.deleteCategoryHandler );

export default router