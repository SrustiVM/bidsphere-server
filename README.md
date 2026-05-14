# BidSphere — Backend (Express + MongoDB)

REST API for the BidSphere real-time auction PWA.

## Tech Stack
- Node.js · Express.js · MongoDB Atlas · Mongoose
- express-validator (input validation), helmet (security headers), cors, morgan, dotenv

## Project Structure
```
server/
├── config/db.js              MongoDB connection
├── controllers/              Business logic
├── models/Item.js            Mongoose schema
├── routes/itemRoutes.js      REST endpoints + validation
├── middleware/errorHandler.js
├── server.js                 Entry point
├── .env.example
└── package.json
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` and paste your MongoDB Atlas connection string into `MONGO_URI`.

3. **Run in dev mode**
   ```bash
   npm run dev
   ```
   API will be live at `http://localhost:5000`.

## REST API

| Method | Endpoint              | Description                       |
|--------|-----------------------|-----------------------------------|
| GET    | `/api/health`         | Health check                      |
| GET    | `/api/items`          | List all auction items            |
| POST   | `/api/items`          | Create a new auction item         |
| PUT    | `/api/bid/:id`        | Place a bid on an item            |
| DELETE | `/api/items/:id`      | Delete an auction item            |
| GET    | `/api/leaderboard`    | Top 5 items by current bid        |

### Sample requests

**Create an item**
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Vintage Camera",
    "description":"1956 rangefinder camera in collector condition.",
    "category":"Collectibles",
    "imageUrl":"https://example.com/cam.jpg",
    "startingPrice":1200,
    "endsAt":"2026-12-31T23:59:00.000Z"
  }'
```

**Place a bid**
```bash
curl -X PUT http://localhost:5000/api/bid/<ITEM_ID> \
  -H "Content-Type: application/json" \
  -d '{"bidder":"alex","amount":1500}'
```

## Connecting the Frontend

In the **frontend** project root, create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```
Restart the frontend dev server. The app will switch from local-storage demo
mode to live API mode automatically.

## Deploying

### Backend → Render
1. Push this folder to GitHub.
2. On [render.com](https://render.com), create a new **Web Service** from the repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Add environment variables `MONGO_URI` and `CORS_ORIGIN` in Render's dashboard.

### Database → MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Add a database user, allow your IP (or 0.0.0.0/0 for testing).
3. Copy the connection string into `MONGO_URI`.

### Frontend → Vercel
1. Push the frontend repo to GitHub.
2. Import into [vercel.com](https://vercel.com).
3. Set env var `VITE_API_URL` to your Render API URL (e.g. `https://bidsphere-api.onrender.com/api`).
