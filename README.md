# Spot

Backend API built with Node.js, Express, and MongoDB (Mongoose).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

3. Start the server:
   ```bash
   node server.js
   ```
   The server runs on port `3000`.

## API Endpoints

- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Log in an existing user
