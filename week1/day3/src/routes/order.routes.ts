import { Router } from "express"
import {  checkoutHandler, createOrderHandler, deleteOrderHandler, getAllOrderHandler, getOrderByIdHandler, searchOrderHandler} from "../controllers/orders.controller";
// import { validate } from "../utils/validator";
// import { getOrderByIdValidation, createOrderValidation } from "../middlewares/order.validation";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router()



router.post('/checkout', authenticate,checkoutHandler)

router.get('/', getAllOrderHandler)

router.get('/search', searchOrderHandler);

router.get('/:id', getOrderByIdHandler);

router.post('/',  createOrderHandler);

router.delete('/:id', deleteOrderHandler);



export default router