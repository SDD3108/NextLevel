import express from "express"
import cors from "cors"
import logger from "./middleware/logger.js"
import { notFound, errorHandler } from "./middleware/errors.js"
import backlogRoutes from "./routes/backlogRoutes.js"
import platformRoutes from "./routes/platformRoutes.js"

const app = express()

app.use(logger)
app.use(cors({ origin: "http://localhost:3001" }))
app.use(express.json())
app.use("/api/backlog", backlogRoutes)
app.use("/api/platforms", platformRoutes)

// TODO (Дамир) • После получения роутеров Сары подключи их перед notFound.
// GET /api/genres должен возвращать массив жанров, GET /api/prices принимает title.
// При отказе внешнего сервиса передавайте в errorHandler ошибку со status 502.

app.use(notFound)
app.use(errorHandler)

export default app
