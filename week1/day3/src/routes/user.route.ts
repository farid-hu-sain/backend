import { Router } from "express"
import { createUserHandler, getAllUsersHandler, getUserByIdHandler, removeUserHandler, updateUserHandler } from "../controllers/user.controller";
import { validate } from "../utils/validator";
import { createUserValidation, getUserByIdValidation } from "../middlewares/user.validation";


const router = Router()

router.get('/', getAllUsersHandler)

router.get('/:id',validate(getUserByIdValidation), getUserByIdHandler);

router.post('/', validate(createUserValidation), createUserHandler);

router.post('/:id', updateUserHandler)

router.delete('/:id', removeUserHandler);

export default router