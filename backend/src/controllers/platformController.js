import * as platforms from "../models/platformModel.js"

const isPositiveInteger = (value, max)=>{
  return typeof value == "string" && /^[1-9]\d*$/.test(value) && Number(value) <= max;
}

export const validateId = (req, res, next)=>{
  if(!isPositiveInteger(req.params.id, 2147483647)){
    return res.status(400).json({ message: "Invalid platform id" })
  }
  req.resourceId = Number(req.params.id)
  next()
}

export const validateName = (req, res, next)=>{
  const name = typeof req.body?.name == "string" ? req.body.name.trim() : ""
  if(!name || name.includes("\0") || [...name].length > 60){
    return res.status(400).json({ message: "Name must contain 1 to 60 characters" })
  }
  req.platformName = name
  next()
}

const missing = (res)=>{
  return res.status(404).json({ message: "Platform not found" })
}

export const listPlatforms = async(req, res)=>{
  const { limit } = req.query
  if(limit !== undefined && !isPositiveInteger(limit, 100)){
    return res.status(400).json({ message: "Limit must be an integer from 1 to 100" })
  }
  const rows = await platforms.findAll(limit == undefined ? null : Number(limit))
  res.json(rows)
}

export const getPlatform = async(req, res)=>{
  const row = await platforms.findById(req.resourceId)
  if(!row){
    return missing(res)
  }
  res.json(row)
}

export const createPlatform = async(req, res)=>{
  const row = await platforms.create(req.platformName)
  res.location("/api/platforms/" + row.id).status(201).json(row)
}

export const updatePlatform = async(req, res)=>{
  const row = await platforms.rename(req.resourceId, req.platformName)
  if(!row){
    return missing(res)
  }
  res.json(row)
}

export const deletePlatform = async(req, res)=>{
  const deleted = await platforms.remove(req.resourceId)
  if(!deleted){
    return missing(res)
  }
  res.status(204).end()
}
