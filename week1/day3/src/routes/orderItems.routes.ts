import { Router } from "express"
import { OrderItemsController } from "../controllers/orderItems.controller";
import { validate } from "../utils/validator";
import { createOrderItemsValidation, getOrderItemsByIdValidation } from "../middlewares/orderItems.validation";
import { OrderItemsRepository } from "../repository/orderItems.repository";
import { OrderItemsService } from "../services/orderItems.service";
import prismaIntance from "../prisma";

const repo = new OrderItemsRepository(prismaIntance)
const service = new OrderItemsService(repo)
const controller = new OrderItemsController(service)


const router = Router()

router.get('/', controller.getAllOrderItemsHandler)
router.get('/stats', controller.getstats)

router.get('/:id',validate(getOrderItemsByIdValidation), controller.getOrderItemsByIdHandler);

router.post('/', validate(createOrderItemsValidation), controller.createOrderItemsHandler);

router.post('/:id', controller.updateOrderItemsHandler)

router.delete('/:id', controller.deleteOrderItemsHandler );

export default router

