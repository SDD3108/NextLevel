/*
Дамир • 4. Два разных обработчика
1. Экспортируй notFound. Если запрос дошёл сюда, подходящего маршрута нет. Отправь один JSON с полем message и кодом 404.
2. Отдельно экспортируй errorHandler. Express узнаёт его по четырём параметрам именно в порядке err, req, res, next. Сохрани все четыре.
3. Если ответ уже начат (res.headersSent), передай ошибку дальше через next(err) и выйди.
4. Если express.json сообщает о сломанном JSON (entity.parse.failed), верни 400 с понятным сообщением. Учитывай и другие известные ошибки клиента, например слишком большое тело 413.
5. Остальные неожиданные ошибки запиши в терминал и верни 500 с нейтральным message. Не отправляй err, stack или пути файлов в браузер.
Проверка. Неизвестный URL даёт 404. Сломанный JSON даёт 400. Локально можно временно вызвать ошибку в контроллере и проверить 500, затем удалить тестовое изменение.
*/

export const notFound = (req, res)=>{
    const message = {
        message: "Route not found"
    }
    res.status(404).json(message)
}
export const errorHandler = (err, req, res, next)=>{
    if(res.headersSent){
        return next(err)
    }
    
    switch(err.status){
        case 400:
            const messageText = err.type == "entity.parse.failed" ? "Invalid JSON" : "Bad request"
            const message = {
                message: messageText
            }
            return res.status(400).json(message)
        case 413:
            const message413 = {
                message: "Request body too large"
            }
            return res.status(413).json(message413)
        case 415:
            const message415 = {
                message: "Unsupported media type"
            }
            return res.status(415).json(message415)
        default:
            console.error(err)
            res.status(500).json({ message: "Internal server error" })
    }
    // if(err.status == 400){
    //     const messageText = err.type == "entity.parse.failed" ? "Invalid JSON" : "Bad request"
    //     const message = {
    //         message: messageText
    //     }
    //     return res.status(400).json(message)
    // }
    // if(err.status == 413){
    //     const message = {
    //         message: "Request body too large"
    //     }
    //     return res.status(413).json(message)
    // }
    // if(err.status == 415){
    //     const message = {
    //         message: "Unsupported media type"
    //     }
    //     return res.status(415).json(message)
    // }
    // console.error(err)
    // res.status(500).json({ message: "Internal server error" })
}
  