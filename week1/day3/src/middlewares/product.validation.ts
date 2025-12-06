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
    .custom(value => value > 0).withMessage('Harga harus lebih dari 0')
];

export const getProductByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];