# NextLevel back

NextLevel Backlog lets players keep a shared game list, search by title and update their progress.

Team members — [Damir Satimov](https://github.com/SDD3108) and [@kwnkatomi](https://github.com/kwnkatomi).

## Run locally

Use Node.js 24 (tested with 24.24.0) and npm. Start each terminal at the repository root.

**Terminal 1 — Express API**

```sh
cd backend
npm ci
npm run dev
```

Development mode uses Node's file watcher. Stop it with Ctrl+C and run `npm start` to start without watching. The API uses `process.env.PORT` or port 3000. Keep port 3000 for the current client.

**Terminal 2 — Next.js**

```sh
cd nextlevel
npm ci
npm run dev -- -p 3001
```

Open [My backlog](http://localhost:3001/backlog). Use localhost because the API allows the browser origin `http://localhost:3001`. The Backlog page calls the local Express API directly. Data is shared across tabs and resets when the API restarts.

## API

POST and PUT require Content-Type `application/json` and both fields. A title must contain 1–100 characters after trimming. Status must be exactly `Plan to play`, `Playing` or `Finished`. The server assigns positive integer IDs.

```json
{"title":"Celeste","status":"Plan to play"}
```

| Method | Path | Request body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | /api/backlog?search=port | None | 200 array | 400, 500 |
| GET | /api/backlog/:id | None | 200 game | 400, 404, 500 |
| POST | /api/backlog | title, status | 201 game | 400, 413, 415, 500 |
| PUT | /api/backlog/:id | title, status | 200 game | 400, 404, 413, 415, 500 |
| DELETE | /api/backlog/:id | None | 204 empty | 400, 404, 500 |

Search is optional, case-insensitive and matches part of a title. No matches returns an empty array. Errors contain a JSON `message`. An invalid ID returns 400. An unknown positive ID or route returns 404. Unexpected errors return 500 without a stack trace.

## Example after a fresh start

```sh
curl http://localhost:3000/api/backlog
```

```json
[{"id":1,"title":"Portal","status":"Playing"},{"id":2,"title":"Hollow Knight","status":"Finished"}]
```

## Project structure

- `nextlevel/app/backlog/` — React page, forms, search and fetch requests.
- `nextlevel/src/common/` — shared navigation and footer.
- `backend/` — npm scripts and dependency lockfile.
- `backend/src/` — app.js builds the Express application and server.js starts the listener.
- `backend/src/routes/` — maps HTTP methods and paths to handlers.
- `backend/src/controllers/` — validates input and sends HTTP responses.
- `backend/src/models/` — stores games in memory and implements CRUD operations.
- `backend/src/middleware/` — logs requests, validates IDs and handles errors.
