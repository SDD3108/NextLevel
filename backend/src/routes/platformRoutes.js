import { Router } from "express"
import {
  validateId, validateName, listPlatforms, getPlatform,
  createPlatform, updatePlatform, deletePlatform,
} from "../controllers/platformController.js"

const router = Router()

router.get("/", listPlatforms)
router.post("/", validateName, createPlatform)
router.get("/:id", validateId, getPlatform)
router.put("/:id", validateId, validateName, updatePlatform)
router.delete("/:id", validateId, deletePlatform)

export default router
