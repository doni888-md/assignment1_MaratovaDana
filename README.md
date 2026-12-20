# Assignment 1 — Songs API (Node.js, no frameworks)

- **Full name:** Dana Maratova
- **Group:** SE-2533
- **Last digit of student ID:** 7
- **Variant:** Songs (`/api/songs`, filter by `artist`)

## Install and run

```bash
npm install
npm start      # run the server
npm run dev    # restart automatically on file changes
```

The server runs on `http://localhost:3000` (or on `PORT` from the environment).

## Endpoints

| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/songs` | List songs, optional `?artist=` filter | `curl "http://localhost:3000/api/songs?artist=queen"` |
| GET | `/api/songs/:id` | Get one song | `curl http://localhost:3000/api/songs/11111111-1111-4111-8111-111111111111` |
| POST | `/api/songs` | Create a song | `curl -X POST http://localhost:3000/api/songs -H "Content-Type: application/json" -d '{"title":"T","artist":"A","genre":"G","durationSec":100}'` |
| PUT | `/api/songs/:id` | Replace a song | `curl -X PUT http://localhost:3000/api/songs/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d '{"title":"T","artist":"A","genre":"G","durationSec":100}'` |
| PATCH | `/api/songs/:id` | Partial update | `curl -X PATCH http://localhost:3000/api/songs/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d '{"genre":"Pop"}'` |
| DELETE | `/api/songs/:id` | Delete a song | `curl -X DELETE http://localhost:3000/api/songs/11111111-1111-4111-8111-111111111111` |

## AI usage statement

I used Claude as a tutor: it explained the assignment and helped me build the project step by step. I read and tested every file and I can explain the code.