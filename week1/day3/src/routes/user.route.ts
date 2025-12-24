import { Router } from "express"
import { UserController } from "../controllers/user.controller";
import { validate } from "../utils/validator";
import { createUserValidation, getUserByIdValidation } from "../middlewares/user.validation";
import { UserRepository } from "../repository/user.repository";
import { UserService } from "../services/user.service";
import prismaIntance from "../prisma";

const repo = new UserRepository(prismaIntance)
const service = new UserService(repo)
const controller = new UserController(service)


const router = Router()

router.get('/', controller.getAllUserHandler)
router.get('/stats', controller.getstats)

router.get('/:id',validate(getUserByIdValidation), controller.getUserByIdHandler);

router.post('/', validate(createUserValidation), controller.createUserHandler);

router.post('/:id', controller.updateUserHandler)

router.delete('/:id', controller.deleteUserHandler );

export default router