import { Router } from "express"
import { createProductValidation, getProductByIdValidation, validate } from "../middlewares/product.validation";
import { createCategoryHandler, getAllCategoriesHandler, getCategoryByIdHandler, removeCategoryHandler, searchCategoryHandler } from "../controllers/category.controller";
import { createUser, getAllUsers, searchUser } from "../services/product.service";
import { createNewUser, getByID, remove, searchUserByAge } from "../controllers/product.controller";

const router2 = Router()

router2.get('/', getAllUsers)

router2.get('/:id',validate(getProductByIdValidation), getByID);


router2.get('/serach', searchUserByAge);


router2.post('/', validate(createProductValidation), createNewUser);

router2.delete('/:id', remove);

export default router2