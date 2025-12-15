import { Router } from "express"
import { createProductValidation, getProductByIdValidation } from "../middlewares/product.validation";
import { createNewUser, getAll, getByID, remove, searchUserByAge } from "../controllers/product.controller";
import { validate } from "../utils/validator";

const router = Router()

router.get('/', getAll)

router.get('/:id',validate(getProductByIdValidation), getByID);


router.get('/search', searchUserByAge);


router.post('/', validate(createProductValidation), createNewUser);

router.delete('/:id', remove);

export default router