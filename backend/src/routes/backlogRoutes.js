import { Router } from "express"
import { checkId } from "../middleware/checkId.js"
import {
  listGames,
  getGame,
  createGame,
  updateGame,
  deleteGame
} from "../controllers/backlogController.js"

const router = Router()

router.get("/", listGames)
router.post("/", createGame)
router.get("/:id", checkId, getGame)
router.put("/:id", checkId, updateGame)
router.delete("/:id", checkId, deleteGame)

export default router
