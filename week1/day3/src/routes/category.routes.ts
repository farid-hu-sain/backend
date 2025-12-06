import { Router } from "express";
import { createCa, getA, getByI, removeCate } from "../controllers/category.controller";

const router = Router()

router.get('/', getA);                   
router.get('/:id', getByI);         
router.post('/', createCa);            
router.delete('/:id', removeCate);       

export default router;