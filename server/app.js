import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import bookRoutes from "./routes/book.js";
import readingListRoutes from "./routes/readinglist.js";
import scrapeRoutes from "./routes/scrape.js";
import cron from "node-cron";
import { scrapeAndSave } from "./controllers/scrapeBooks.js";

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/library_db";
const PORT = process.env.PORT || 4000;

mongoose
  .connect(MONGO_URI, {
    dbName: "library_db",
  })
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/reading-list", readingListRoutes);
app.use("/api/scrape", scrapeRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

// Run scraping daily at 02:00 server time
cron.schedule("0 2 * * *", async () => {
  try {
    await scrapeAndSave({ query: { q: "javascript", limit: 50 } }, { json: () => {} });
    console.log("Daily scrape completed");
  } catch (e) {
    console.error("Daily scrape failed", e);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


