# Notepad API

A small REST API for creating, reading, updating and deleting notes, built with **Node.js** and **Express 5**. Notes are stored in a local JSON file, so there is no database to install or configure.

The project uses a layered structure (routes → controllers → repository) that keeps HTTP handling separate from data storage, which makes it easy to swap the JSON file for a real database later.

## Features

- Create notes with a title and content
- List all saved notes, or get a single note by its ID
- Update a note's title and content
- Delete a single note, or all notes at once
- Unique IDs generated with `crypto.randomUUID()`
- Input validation with clear error responses
- JSON `404` response for unknown routes and a clear message for malformed JSON bodies
- File-based persistence: the data folder and file are created automatically on the first save
- Native ES modules (`.mjs`)

## Tech stack

| Tool | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | Runtime |
| [Express 5](https://expressjs.com/) | HTTP server and routing |
| [nodemon](https://nodemon.io/) | Auto-restart during development (optional) |

## Getting started

### Prerequisites

- Node.js **20 or later**
- npm (installed with Node.js)

### Installation

```bash
git clone https://github.com/IsaacAdeBuilds/notepad-api.git
cd notepad-api
npm install
```

### Running the server

```bash
npm start
```

The server starts on **http://localhost:3000**.

For development, use one of the watch modes, which restart the server when you change a file:

| Command | What it does |
|---|---|
| `npm start` | Runs the server once |
| `npm run dev` | Restarts on changes using Node's built-in `--watch` |
| `npm run start:dev` | Restarts on changes using nodemon, ignoring `data/` so saving a note doesn't trigger a restart |

## API reference

Base URL: `http://localhost:3000/api/v1`

All request and response bodies are JSON.

| Method | Path | Description |
|---|---|---|
| `POST` | `/notes` | Create a note |
| `GET` | `/notes` | List all notes |
| `GET` | `/notes/:id` | Get a single note |
| `PUT` | `/notes/:id` | Update a note |
| `DELETE` | `/notes/:id` | Delete a single note |
| `DELETE` | `/notes` | Delete all notes |

### Create a note

```http
POST /api/v1/notes
Content-Type: application/json
```

**Request body**

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | Yes | The note's title |
| `content` | string | Yes | The note's body text |

```json
{
  "title": "Shopping list",
  "content": "Milk, eggs, bread"
}
```

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `201 Created` | The note was saved | `{ "note": { ... }, "msg": "Your note has been created successfully" }` |
| `400 Bad Request` | `title` or `content` is missing, not a string, or empty | `{ "msg": "Invalid request" }` |
| `400 Bad Request` | The body is not valid JSON | `{ "msg": "Invalid JSON" }` |
| `500 Internal Server Error` | The note could not be saved | `{ "msg": "There was an error on this side, please try again later :(" }` |

```json
{
  "note": {
    "id": "3f1c2a9e-8b4d-4c7a-9e21-5d6f0a7b8c90",
    "title": "Shopping list",
    "content": "Milk, eggs, bread"
  },
  "msg": "Your note has been created successfully"
}
```

### List all notes

```http
GET /api/v1/notes
```

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `200 OK` | Success | An array of notes, or `[]` if there are none |
| `500 Internal Server Error` | The notes could not be read | `{ "msg": "There was an error getting all notes, please try again later :(" }` |

```json
[
  {
    "id": "3f1c2a9e-8b4d-4c7a-9e21-5d6f0a7b8c90",
    "title": "Shopping list",
    "content": "Milk, eggs, bread"
  }
]
```

### Get a single note

```http
GET /api/v1/notes/:id
```

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `200 OK` | Success | The note object |
| `404 Not Found` | No note has this ID | `{ "msg": "The note you were looking for was not found in the directory!" }` |
| `500 Internal Server Error` | The notes could not be read | `{ "msg": "There was an error retrieving your note, please try again later :(" }` |

### Update a note

```http
PUT /api/v1/notes/:id
Content-Type: application/json
```

Replaces the note's `title` and `content`. Both fields are required; the ID stays the same.

**Request body**

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | string | Yes | The new title |
| `content` | string | Yes | The new body text |

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `200 OK` | The note was updated | `{ "note": { ... }, "msg": "Your note has been updated successfully" }` |
| `400 Bad Request` | The ID is not a 36-character UUID, or `title`/`content` is missing, not a string, or empty | `{ "msg": "Invalid request" }` |
| `404 Not Found` | No note has this ID | `{ "msg": "The note you were trying to update was not found in the directory!" }` |
| `500 Internal Server Error` | The note could not be saved | `{ "msg": "There was an error updating your note, please try again later :(" }` |

### Delete a note

```http
DELETE /api/v1/notes/:id
```

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `200 OK` | The note was deleted | `{ "msg": "Your note has been deleted successfully" }` |
| `400 Bad Request` | The ID is not a 36-character UUID | `{ "msg": "Invalid request" }` |
| `404 Not Found` | No note has this ID | `{ "msg": "The note you were trying to delete was not found in the directory!" }` |
| `500 Internal Server Error` | The note could not be deleted | `{ "msg": "There was an error deleting your note, please try again later :(" }` |

### Delete all notes

```http
DELETE /api/v1/notes
```

> **Warning:** this permanently removes every note.

**Responses**

| Status | Meaning | Body |
|---|---|---|
| `200 OK` | All notes were deleted | `{ "msg": "Your notes have been deleted successfully" }` |
| `200 OK` | There were no notes | `{ "msg": "There are no notes to delete!" }` |
| `500 Internal Server Error` | The notes could not be deleted | `{ "msg": "There was an error deleting all notes, please try again later :(" }` |

### Unknown routes

Any path or method not listed above returns `404 Not Found` with `{ "msg": "Route does not exist!" }`.

## Try it out

With the server running, in a second terminal:

**macOS / Linux / Git Bash**

```bash
# Create a note
curl -X POST http://localhost:3000/api/v1/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Shopping list", "content": "Milk, eggs, bread"}'

# List notes
curl http://localhost:3000/api/v1/notes

# Get, update and delete a note (replace <id> with a real ID)
curl http://localhost:3000/api/v1/notes/<id>
curl -X PUT http://localhost:3000/api/v1/notes/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Shopping list", "content": "Milk, eggs, bread, butter"}'
curl -X DELETE http://localhost:3000/api/v1/notes/<id>

# Delete all notes
curl -X DELETE http://localhost:3000/api/v1/notes
```

**Windows PowerShell**

```powershell
# Create a note
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/v1/notes `
  -ContentType "application/json" `
  -Body '{"title": "Shopping list", "content": "Milk, eggs, bread"}'

# List notes
Invoke-RestMethod http://localhost:3000/api/v1/notes

# Get, update and delete a note (replace <id> with a real ID)
Invoke-RestMethod http://localhost:3000/api/v1/notes/<id>
Invoke-RestMethod -Method Put -Uri http://localhost:3000/api/v1/notes/<id> `
  -ContentType "application/json" `
  -Body '{"title": "Shopping list", "content": "Milk, eggs, bread, butter"}'
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/api/v1/notes/<id>

# Delete all notes
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/api/v1/notes
```

You can also use a client such as [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/) or the VS Code REST Client extension.

## Project structure

```
notepad-api/
├── data/                         # Created at runtime (git-ignored)
│   └── notes.json                # Saved notes
├── src/
│   ├── index.mjs                 # App entry point: middleware, routes, server start
│   ├── routes/
│   │   └── notesRoutes.mjs       # Maps URLs and HTTP methods to controllers
│   ├── controllers/
│   │   └── notesController.mjs   # Validates requests and builds responses
│   └── repositories/
│       └── notesRepository.mjs   # Reads and writes notes.json
├── package.json
└── LICENSE
```

### How a request flows

```
HTTP request
   │
   ▼
routes/notesRoutes.mjs          picks the handler for the method and path
   │
   ▼
controllers/notesController.mjs validates input, calls the repository, sends the response
   │
   ▼
repositories/notesRepository.mjs reads from / writes to data/notes.json
```

Only the repository knows how notes are stored. Moving to a database such as SQLite or MongoDB means rewriting `readNotes` and `saveNotes`; the routes and controllers stay the same.

## Data storage

- Notes live in `data/notes.json` at the project root. The path is resolved from the repository file's location, so it is the same no matter which folder you start the server from.
- The `data/` folder is created on the first save. Until then, `GET /notes` returns `[]`.
- `data/` is listed in `.gitignore`, so your notes are never committed.
- To reset all notes, stop the server and delete `data/notes.json`.

## Limitations

This project is built for learning and local use. Before using it for anything more, be aware that:

- **Every save rewrites the whole file.** Two requests saving at the same moment can overwrite each other's changes.
- **A crash during a write can corrupt `notes.json`**, after which reads fail until the file is fixed or deleted.
- **There is no authentication.** Anyone who can reach the server can read, change and delete notes, including all of them at once.
- **The port is fixed at 3000.**

## Roadmap

- [x] Get a single note: `GET /api/v1/notes/:id`
- [x] Update a note: `PUT /api/v1/notes/:id`
- [x] Delete a note: `DELETE /api/v1/notes/:id`
- [x] Delete all notes: `DELETE /api/v1/notes`
- [x] Return the created note in the `201` response
- [ ] Partial updates: `PATCH /api/v1/notes/:id`
- [ ] `createdAt` and `updatedAt` timestamps
- [ ] Configurable port through a `PORT` environment variable
- [ ] Automated tests
- [ ] Replace the JSON file with a database

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

Released under the [MIT License](LICENSE).
