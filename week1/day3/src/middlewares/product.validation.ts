
import { body, param, } from "express-validator";



export const createProductValidation = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama user wajib diisi')
    .isLength({ min: 3 }).withMessage('Nama user minimal 3 karakter'),
  
  body('asal')
    .trim()
    .notEmpty().withMessage('asal wajib diisi'),
  
  body('pekerjaan')
    .trim()
    .notEmpty().withMessage('Pekerjaan wajib diisi'),

  body('umur')
    .isNumeric().withMessage('Harga harus angka')
    .custom(value => value > 0).withMessage('Harga harus lebih dari 0'),

  body('categoryId')
  .isNumeric().withMessage('ID kategori harus angka').toInt()
  .custom(value => value > 0).withMessage('ID kategori harus lebih dari 1')
];

export const getProductByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];