import { Router } from "express";
import { requireAuth } from "../middlware/auth.js";
import { addToReadingList, removeFromReadingList, listReadingList } from "../controllers/readingListController.js";

const router = Router();

router.use(requireAuth);

router.get("/", listReadingList);
router.post("/", addToReadingList);
router.delete("/:id", removeFromReadingList);

export default router;


