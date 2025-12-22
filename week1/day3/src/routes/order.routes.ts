import { Router } from "express"
import {  checkoutHandler, createOrderHandler, deleteOrderHandler, getAllOrderHandler, getOrderByIdHandler, } from "../controllers/orders.controller";
// import { validate } from "../utils/validator";
// import { getOrderByIdValidation, createOrderValidation } from "../middlewares/order.validation";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router()



router.post('/checkout', authenticate,checkoutHandler)

router.get('/', getAllOrderHandler)


router.get('/:id', getOrderByIdHandler);

router.post('/',  createOrderHandler);

router.delete('/:id', deleteOrderHandler);



export default router