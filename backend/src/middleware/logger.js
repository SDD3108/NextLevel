const logger = (req,res,next)=>{
    const time = performance.now();
    res.once("finish",()=>{
        const newTime = (performance.now() - time).toFixed(2);
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${newTime} ms`);
    })
    next();
}

export default logger