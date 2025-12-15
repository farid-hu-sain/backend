import { Router } from "express"
import { createOrderItemHandler, deleteOrderItemHandler, getAllOrderItemHandler, getOrderItemByIdHandler, searchOrderItemHandler} from "../controllers/orderItems.controller";
import { validate } from "../utils/validator";
import { createOrderItemValidation, getOrderItemByIdValidation } from "../middlewares/orderItem.validation";

const router2 = Router()

router2.get('/', getAllOrderItemHandler)

router2.get('/:id',validate(getOrderItemByIdValidation), getOrderItemByIdHandler);


router2.get('/search', searchOrderItemHandler);


router2.post('/', validate(createOrderItemValidation), createOrderItemHandler);

router2.delete('/:id', deleteOrderItemHandler);

export default router2