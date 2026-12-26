/*
Дамир • 3. Журнал запросов
Middleware — функция, через которую проходит запрос. req содержит запрос, res отвечает клиенту, next передаёт работу дальше.
1. Создай и экспортируй функцию logger с этими тремя параметрами.
2. В начале каждого запроса запомни время через performance.now(). Храни его внутри функции, чтобы запросы не мешали друг другу.
3. Подпишись у res на событие finish один раз. Оно произойдёт, когда ответ уже отправлен.
4. Внутри обработчика события вычти начальное время из нового значения. Округли результат и выведи req.method, req.originalUrl, res.statusCode и время в миллисекундах.
5. Сразу после регистрации обработчика вызови next() один раз. Если ждать finish для вызова next, ответ никогда не начнётся.
Проверка. Открой /api/backlog?search=portal. В терминале ожидается одна строка вроде GET /api/backlog?search=portal 200 4 ms. Время будет другим.
*/
const logger = (req,res,next)=>{
    const time = performance.now();
    res.once("finish",()=>{
        const newTime = (performance.now() - time).toFixed(2);
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${newTime} ms`);
    })
    next();
}

export default logger