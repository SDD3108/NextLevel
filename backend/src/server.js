import app from "./app.js"
import { pool } from "./db.js"

const port = Number(process.env.PORT || 3000)
if(!Number.isInteger(port) || port < 1 || port > 65535){
  throw new Error("PORT must be an integer from 1 to 65535")
}
try {
  await pool.query("SELECT id, name FROM platforms LIMIT 0")
  const server = app.listen(port,(error)=>{
    if(error){
      console.error("Cannot start HTTP server", error.code)
      process.exitCode = 1
      return pool.end()
    }
    console.log("NextLevel: http://localhost:" + port + "/api/platforms")
  })

  const stop = ()=>{
    server.close(() => pool.end())
  }
  process.once("SIGINT", stop)
  process.once("SIGTERM", stop)
}
catch(error){
  console.error("Check DATABASE_URL and db/schema.sql", error.code || error.name)
  await pool.end()
  process.exitCode = 1
}
