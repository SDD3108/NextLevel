const {
  findAll,
  findById,
  addGame,
  replaceGame,
  removeGame,
} = require("../models/backlogModel.js")

const ALLOWED_STATUSES = ["Plan to play", "Playing", "Finished"]

function validateGameBody(body) {
  if (!body || typeof body !== "object") {
    return { 
        error: "Request body is required" 
    }
  }

  const { title, status } = body

  if (typeof title !== "string") {
    return { 
        error: "Title must be a string" 
    }
  }

  const trimmedTitle = title.trim()

  if (trimmedTitle.length < 1 || trimmedTitle.length > 100) {
    return { 
        error: "Title must be between 1 and 100 characters" 
    }
  }

  if (typeof status !== "string" || !ALLOWED_STATUSES.includes(status)) {
    return {
      error: "Status must be one of: Plan to play, Playing, Finished",
    }
  }

  return {
    data: {
      title: trimmedTitle,
      status,
    },
  }
}

function listGames(req, res) {
  const { search } = req.query

  if (search !== undefined && typeof search !== "string") {
    return res.status(400).json({ message: "Search must be a string" })
  }

  const query = search === undefined ? "" : search.trim()
  const games = findAll(query)

  return res.status(200).json(games)
}

function getGame(req, res) {
  const game = findById(req.gameId)

  if (!game) {
    return res.status(404).json({ message: "Game not found" })
  }

  return res.status(200).json(game)
}

function createGame(req, res) {
  const validation = validateGameBody(req.body)

  if (validation.error) {
    return res.status(400).json({ message: validation.error })
  }

  const { title, status } = validation.data
  const newGame = addGame(title, status)

  return res.status(201).json(newGame)
}

function updateGame(req, res) {
  const validation = validateGameBody(req.body)

  if (validation.error) {
    return res.status(400).json({ message: validation.error })
  }

  const { title, status } = validation.data
  const updatedGame = replaceGame(req.gameId, title, status)

  if (!updatedGame) {
    return res.status(404).json({ message: "Game not found" })
  }

  return res.status(200).json(updatedGame)
}

function deleteGame(req, res) {
  const removed = removeGame(req.gameId)

  if (!removed) {
    return res.status(404).json({ message: "Game not found" })
  }

  return res.status(204).send()
}

module.exports = {
  listGames,
  getGame,
  createGame,
  updateGame,
  deleteGame,
}