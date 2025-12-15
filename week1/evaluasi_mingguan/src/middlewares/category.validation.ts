
import { body, param} from "express-validator";


export const createCategoryValidation = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama user wajib diisi')
    .isLength({ min: 5 }).withMessage('Nama user minimal 5 karakter'),
  
  body('deskripsi')
    .trim()
    .notEmpty().withMessage('penerbit wajib diisi'),
];

export const getCategoryByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];