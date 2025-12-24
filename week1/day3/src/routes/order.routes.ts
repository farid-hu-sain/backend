import { Router } from "express"
import { OrderController } from "../controllers/order.controller";
import { validate } from "../utils/validator";
import { createOrderValidation, getOrderByIdValidation } from "../middlewares/order.validation";
import { OrderRepository } from "../repository/order.repository";
import { OrderService } from "../services/order.service";
import prismaIntance from "../prisma";

const repo = new OrderRepository(prismaIntance)
const service = new OrderService(repo)
const controller = new OrderController(service)


const router = Router()

router.get('/', controller.getAllOrderHandler)
router.get('/stats', controller.getstats)

router.get('/:id',validate(getOrderByIdValidation), controller.getOrderByIdHandler);

router.post('/', validate(createOrderValidation), controller.createOrderHandler);

router.post('/:id', controller.updateOrderHandler)

router.delete('/:id', controller.deleteOrderHandler );

export default router

