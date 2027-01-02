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
    // то что пустые это тебе сара
    switch(err.code){
        case "23001":
        
        case "23503":
            return res.status(400).json({ message: "Related record is missing or still in use" })
        break;
        case "23505":
            return res.status(409).json({ message: "Record already exists" })
        break;
        case "23502":

        break;
        case "23514":
        
        break;
        case "22001":
        
        break;
        case "22003":
        
        break;
        case "22P02":
            return res.status(400).json({ message: "Invalid field value" })
        break;
        default:
            console.error("Unexpected request error", err.code || err.name)
            return res.status(500).json({ message: "Internal server error" })
        break;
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
  