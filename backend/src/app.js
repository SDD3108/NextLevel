/*
Дамир • 2. Сборка приложения
1. Импортируй express из установленного пакета. Вызови его, сохрани результат как app и экспортируй по умолчанию.
2. Сначала проверь запуск с server.js. До добавления маршрутов ответ Cannot GET / нормален.
3. Подключай готовые части через app.use в порядке ниже. Не импортируй пустые файлы — в них пока нет экспортов.
4. Первым подключи свой logger, чтобы видеть даже неправильные запросы.
5. Затем express.json(). Он превращает присланный JSON в объект req.body. Если забыть скобки, запрос может зависнуть.
6. Подключи express.static к папке client. Из src нужно подняться на два уровня и зайти в client. Для абсолютного пути можно использовать import.meta.dirname и resolve из node:path на Node 24.
   Открывай /backlog/ — файл index.html находится внутри client/backlog. Не раздавай весь репозиторий.
7. Когда готов router, подключи его с общим префиксом /api/backlog. Внутри router этот префикс уже не повторяется.
8. После всех маршрутов подключи notFound. Самым последним подключи errorHandler.
Проверка. GET /backlog/ даёт HTML, GET /api/backlog даёт JSON, GET /no-such-page даёт JSON и 404. Если всё возвращает 404, проверь порядок.
*/
import express from "express"
import cors from "cors"
import { logger } from "./middleware/logger.js"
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
