import { Router } from "express"
import { createOrderHandler, deleteOrderHandler, getAllOrderhandler, getOrderByIdHandler, searchOrderHandler} from "../controllers/orders.controller";
import { validate } from "../utils/validator";
import { getOrderByIdValidation, createOrderValidation } from "../middlewares/order.validation";

const router = Router()

router.get('/', getAllOrderhandler)

router.get('/:id',validate(getOrderByIdValidation), getOrderByIdHandler);


router.get('/search', searchOrderHandler);


router.post('/', validate(createOrderValidation), createOrderHandler);

router.delete('/:id', deleteOrderHandler);

export default router