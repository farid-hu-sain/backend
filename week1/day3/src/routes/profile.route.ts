import { Router } from "express"
import { getProfileByIdValidation, createProfileValidation } from "../middlewares/profile.validation";
import { createProfileHandler, getAllProfileHandler, getProfileByIdHandler, removeProfileHandler, searchProfileHandler, updateProfileHandler} from "../controllers/profile.controller";
import { validate } from "../utils/validator";
import { authenticate } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";



const router = Router()

router.get('/', getAllProfileHandler)

router.get('/:id',validate(getProfileByIdValidation), getProfileByIdHandler);

router.get('/search', searchProfileHandler);

router.post('/',authenticate, upload.single("image"), validate(createProfileValidation), createProfileHandler);

router.put('/:id', updateProfileHandler)

router.delete('/:id', removeProfileHandler);

export default router