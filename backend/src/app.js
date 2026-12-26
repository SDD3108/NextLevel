import express from "express"
import cors from "cors"
import logger from "./middleware/logger.js"
import { notFound, errorHandler } from "./middleware/errors.js"
import backlogRoutes from "./routes/backlogRoutes.js"

const app = express()

app.use(logger)
app.use(cors({ origin: "http://localhost:3001" }))
app.use(express.json())
app.use("/api/backlog", backlogRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
