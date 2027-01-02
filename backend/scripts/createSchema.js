import { readFile } from "node:fs/promises"
import { pool } from "../src/db.js"

try{
  const sql = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8")
  await pool.query(sql)
  console.log("Created platforms, genres and backlog")
}
catch(error){
  console.error("Could not create schema. Check the connection and use an empty database.", error.code)
  process.exitCode = 1
}
finally{
  await pool.end()
}
