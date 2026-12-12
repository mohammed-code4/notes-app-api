# Notes App API

A REST API for user accounts and notes, built with Node.js, Express, and MongoDB. Users can register and log in, then use a JWT to access the note endpoints.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication for note routes
- Create, list, retrieve, update, and delete notes
- Request validation with Zod
- MongoDB persistence through Mongoose
- JSON and URL-encoded request parsing, with CORS enabled
- Centralized API error handling

## Requirements

- Node.js 20.6 or newer
- A reachable MongoDB instance

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project root and configure MongoDB and JWT signing:

   ```env
   MONGO_URL=mongodb://localhost:27017/notes-app
   JWT_SECRET=replace-this-with-a-long-random-secret
   ```

3. Start the server:

   ```sh
   npm start
   ```

The API listens at `http://localhost:8000`. MongoDB's connection URL is read from `MONGO_URL`; the port is fixed at `8000` in `src/server.js`.

## Authentication endpoints

### Register

`POST /api/register`

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

Name must contain at least 2 characters, the email must be valid, and the password must contain at least 6 characters. A successful registration returns the new user's ID, name, and email.

### Log in

`POST /api/login`

```json
{
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

A successful login returns a JWT in the `token` field. Send it in the `Authorization` header for every notes request:

```http
Authorization: Bearer <JWT>
```

## Notes endpoints

All note endpoints require a valid Bearer token.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/notes` | Create a note |
| `GET` | `/api/notes` | List notes for the authenticated user |
| `GET` | `/api/notes/:id` | Retrieve a note by ID |
| `PATCH` | `/api/notes/:id` | Update a note |
| `DELETE` | `/api/notes/:id` | Delete a note |

### Create a note

`POST /api/notes`

```json
{
  "title": "Project ideas",
  "content": "Collect ideas and possible improvements for the next release.",
  "status": "in-progress"
}
```

`title` must contain at least 3 characters and `content` at least 10. The optional `status` can be `not-start`, `in-progress`, `done`, or `pending`; it defaults to `not-start`.

### Update a note

`PATCH /api/notes/:id` accepts any subset of the note fields. Fields that are provided must still satisfy their validation rules.

## Validation and errors

Validation errors return HTTP `400` with a message and field-level errors. Invalid note IDs also return `400`. Missing, invalid, or expired JWTs return HTTP `401`. Duplicate account emails return HTTP `409`. Unexpected errors are logged and returned as a generic HTTP `500` response.

The server logs and exits if an uncaught exception or unhandled promise rejection occurs.

## Project layout

```text
src/
  config/        MongoDB connection
  controllers/   Authentication and note request handlers
  middlewares/   Authentication, validation, and error handling
  models/        Mongoose user and note models
  routes/        Express route definitions
  validations/   Zod request schemas
  server.js      Express app and startup
```

## Tests

The `npm test` script is currently a placeholder; no project test suite is configured.
