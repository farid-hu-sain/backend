import type { NextFunction, Request, Response } from "express";
import { body, param, validationResult, type ValidationChain } from "express-validator";
import { errorResponse } from "../utils/response";

export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const errorList = errors.array().map(err => ({
      field: err.type === 'field' ? err.path : 'unknown',
      message: err.msg
    }));

    return errorResponse(res, 'Validasi gagal', 400, errorList);
  };
};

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