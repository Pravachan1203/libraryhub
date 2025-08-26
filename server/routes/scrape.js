import { Router } from "express";
import { requireAuth, requireRole } from "../middlware/auth.js";
import { scrapeAndSave, getScrapedBooks } from "../controllers/scrapeBooks.js";

const router = Router();

// Get list of scraped books (public endpoint)
router.get("/books", getScrapedBooks);

// Trigger scraping (admin only)
router.post("/", requireAuth, requireRole("admin"), scrapeAndSave);
router.get("/", requireAuth, requireRole("admin"), scrapeAndSave); // allow GET too

export default router;


