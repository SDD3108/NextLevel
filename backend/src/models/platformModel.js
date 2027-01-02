import { pool } from "../db.js"

export const findAll = async(limit)=>{
  const result = await pool.query("SELECT id, name FROM platforms ORDER BY name, id LIMIT $1",[limit])
  return result.rows
}

export const findById = async(id)=>{
  const result = await pool.query("SELECT id, name FROM platforms WHERE id = $1", [id])
  return result.rows[0]
}

export const create = async(name)=>{
  const result = await pool.query("INSERT INTO platforms (name) VALUES ($1) RETURNING id, name",[name])
  return result.rows[0]
}

export const rename = async(id, name)=>{
  const result = await pool.query("UPDATE platforms SET name = $1 WHERE id = $2 RETURNING id, name",[name, id])
  return result.rows[0]
}

export const remove = async(id)=>{
  const result = await pool.query("DELETE FROM platforms WHERE id = $1", [id])
  return result.rowCount == 1
}
