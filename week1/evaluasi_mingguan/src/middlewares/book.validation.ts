
import { body, param} from "express-validator";


export const createBookValidation = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama user wajib diisi')
    .isLength({ min: 5 }).withMessage('Nama user minimal 5 karakter'),
  
  body('penulis')
    .trim()
    .notEmpty().withMessage('penerbit wajib diisi'),
  
  body('penerbit')
    .trim()
    .notEmpty().withMessage('penerbit wajib diisi')
];

export const getBookByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];