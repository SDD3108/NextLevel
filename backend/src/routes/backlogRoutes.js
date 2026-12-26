/*
Дамир • 5. Карта адресов
Router выбирает функцию по двум вещам — HTTP-методу и пути. POST и GET по одному адресу делают разные действия.
1. Импортируй express и создай Router. Экспортируй его по умолчанию для app.js.
2. Согласуй имена функций с напарником. Импортируй готовые функции из ../controllers/backlogController.js и ../middleware/checkId.js.
3. Подключи пять сочетаний. Слева метод и локальный путь, справа последовательность функций.
   GET    /      → listGames
   POST   /      → createGame
   GET    /:id   → checkId → getGame
   PUT    /:id   → checkId → updateGame
   DELETE /:id   → checkId → deleteGame
4. Передавай сами функции без вызова. Скобки вызвали бы их сразу при старте, когда запроса ещё нет.
5. Здесь нет поиска по массиву или отправки ответа. Префикс /api/backlog добавляет app.js.
Проверка. GET /api/backlog/abc должен попасть в checkId. GET /api/backlog не должен требовать id.
*/

import { Router } from "express"
import { checkId } from "@/middleware/checkId.js"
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
