import { Router } from "express";
import { requireAuth, requireRole } from "../middlware/auth.js";
import { createBook, updateBook, deleteBook, getBook, listBooks } from "../controllers/bookController.js";

const router = Router();

router.get("/", listBooks);
router.get("/:id", getBook);

router.post("/", requireAuth, requireRole("admin"), createBook);
router.put("/:id", requireAuth, requireRole("admin"), updateBook);
router.delete("/:id", requireAuth, requireRole("admin"), deleteBook);

export default router;


