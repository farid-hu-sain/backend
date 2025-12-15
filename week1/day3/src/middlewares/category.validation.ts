
import { body, param, } from "express-validator";



export const createCategoryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Nama user wajib diisi')
    .isLength({ min: 3 }).withMessage('Nama user minimal 3 karakter'),
  
  body('umur')
    .isNumeric().withMessage('angka harus angka')
    .custom(value => value > 0).withMessage('angka harus lebih dari 0'),
];

export const getCategoryByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];