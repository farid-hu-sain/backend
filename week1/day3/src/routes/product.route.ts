import { Router } from "express"
import { create, getAll, getByID, remove, search, update } from "../controllers/product.controller"
import { createProductValidation, getProductByIdValidation, validate } from "../middlewares/product.validation";

const router = Router()

router.get('/', getAll)

router.get('/:id',validate(getProductByIdValidation), getByID);

// route ke 4
router.get('/serach', search);


// route ke 5 men 
router.post('/', validate(createProductValidation), create);



// route ke 6
router.put('/:id', update);



// 7. ROUTE DELETE – Hapus produk
router.delete('/:id', remove);

export default router