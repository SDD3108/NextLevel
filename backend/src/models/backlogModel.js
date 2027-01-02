const games = [
  {
    id: 1,
    title: "Portal",
    status: "Playing",
  },
  {
    id: 2,
    title: "Hollow Knight",
    status: "Finished",
  },
]

let nextId = 3

function findAll(search) {
  if (!search) {
    return games
  }

  const query = search.toLowerCase()
  return games.filter((game) => game.title.toLowerCase().includes(query))
}

function findById(id) {
  return games.find((game) => game.id === id)
}

function addGame(title, status) {
  const newGame = {
    id: nextId,
    title,
    status,
  }

  games.push(newGame)
  nextId += 1

  return newGame
}

function replaceGame(id, title, status) {
  const game = findById(id)

  if (!game) {
    return undefined
  }

  game.title = title
  game.status = status

  return game
}

function removeGame(id) {
  const index = games.findIndex((game) => game.id === id)

  if (index === -1) {
    return false
  }

  games.splice(index, 1)
  return true
}

export {
  findAll,
  findById,
  addGame,
  replaceGame,
  removeGame,
}