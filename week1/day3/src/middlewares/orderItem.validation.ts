import { body, param } from "express-validator";

export const createOrderItemValidation = [
  body('order_id')
    .isNumeric().withMessage('Order ID harus angka')
    .custom(value => value > 0).withMessage('Order ID harus lebih dari 0')
    .toInt(),
  
  body('user_id')
    .isNumeric().withMessage('User ID harus angka')
    .custom(value => value > 0).withMessage('User ID harus lebih dari 0')
    .toInt(),
];

export const getOrderItemByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
    .custom(value => value > 0).withMessage('ID harus lebih dari 0')
    .toInt(),
];
