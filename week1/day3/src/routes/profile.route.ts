import { Router } from "express"
import { createProfileValidation, getProfileByIdValidation } from "../middlewares/profile.validation";
import { ProfileController } from "../controllers/profile.controller";

import { validate } from "../utils/validator";
import { authenticate } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload.middleware";
import { ProfileRepository } from "../repository/profile.repository";
import prismaIntance from "../prisma";
import { ProfileService } from "../services/profile.service";


const router = Router()
const repo = new ProfileRepository(prismaIntance)
const service = new ProfileService(repo)
const controller = new ProfileController(service)


router.get('/', controller.getAllProfileHandler)
router.get('/stats', controller.getstats)

router.get('/:id',validate(getProfileByIdValidation), controller.getProfileByIdHandler);

router.post('/',authenticate, upload.single("image"), validate(createProfileValidation), controller.createProfileHandler);

router.put('/:id', controller.updateProfileHandler)

router.delete('/:id', controller.deleteProfileHandler);

export default router
