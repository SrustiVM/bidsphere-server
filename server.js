// BidSphere — main Express server
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const connectDB = require("./config/db");
const itemRoutes = require("./routes/itemRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// ----- Security & utility middleware -----
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

// ----- Health check -----
app.get("/api/health", (_req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

// ----- API routes -----
app.use("/api", itemRoutes);

// ----- 404 + error handler -----
app.use((req, res) => res.status(404).json({ error: "Not found", path: req.originalUrl }));
app.use(errorHandler);

// ----- Boot -----
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`✓ BidSphere API running on http://localhost:${PORT}`));
});
