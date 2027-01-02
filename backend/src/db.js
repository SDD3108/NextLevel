import { Pool } from "pg"

const connectionString = process.env.DATABASE_URL?.trim()
if (!connectionString) {
  throw new Error("Set DATABASE_URL in .env before starting NextLevel")
}

export const pool = new Pool({ connectionString, connectionTimeoutMillis: 5000 })

pool.on("error", () => {
  console.error("A database connection was lost")
})
