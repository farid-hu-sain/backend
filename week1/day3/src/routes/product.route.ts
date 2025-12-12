import { Router } from "express"
import { createProductValidation, getProductByIdValidation } from "../middlewares/product.validation";
import { createNewUser, getAll, getByID, remove, searchUserByAge } from "../controllers/product.controller";
import { validate } from "../utils/validator";

const router2 = Router()

router2.get('/', getAll)

router2.get('/:id',validate(getProductByIdValidation), getByID);


router2.get('/serach', searchUserByAge);


router2.post('/', validate(createProductValidation), createNewUser);

router2.delete('/:id', remove);

export default router2