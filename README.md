# Spot

A Spotify-like backend REST API built with Node.js, Express, MongoDB, JWT cookie authentication, and ImageKit for audio storage.

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Auth:** JWT (stored in HTTP cookies) + `bcryptjs`
- **File Uploads & Storage:** Multer (memory storage) + ImageKit

## Project Structure

```text
Spot/
├── server.js                  # Entry point (starts server on port 3000)
└── src/
    ├── app.js                 # Express app & route mounting
    ├── db/db.js               # MongoDB connection
    ├── models/                # Mongoose schemas (User, Music, Album)
    ├── middlewares/           # authUser & authArtist JWT guards
    ├── controllers/           # Auth, music, and album handlers
    ├── routes/                # auth, music, and display routes
    └── services/              # ImageKit file upload service
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables** in `.env`:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

3. **Run the server:**
   ```bash
   node server.js
   ```
   Server listens on `http://localhost:3000`.

## API Endpoints

### Auth (`/api/auth`)

| Method | Endpoint | Access | Body | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | `username`, `email`, `password`, `role` (`user` \| `artist`) | Register a new user & set `token` cookie |
| `POST` | `/api/auth/login` | Public | `username` or `email`, `password` | Log in & set `token` cookie |
| `POST` | `/api/auth/logout` | Public | — | Clear `token` cookie |

### Music & Albums (`/api/music`) — Artist Only

| Method | Endpoint | Access | Body / Form Data | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/music/upload` | `artist` | `form-data`: `file` (audio), `title` | Upload track to ImageKit & save to DB |
| `POST` | `/api/music/createalbum` | `artist` | JSON: `title`, `musics` (array of music IDs) | Create a new album |

### Browse (`/api`) — Logged-in Users

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/musics` | Logged-in | Get all tracks |
| `GET` | `/api/albums` | Logged-in | Get all albums |
| `GET` | `/api/albums/:id` | Logged-in | Get a specific album with its populated tracks |
