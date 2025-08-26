import { Router } from "express";
import { signup, login, checkToken } from "../controllers/authController.js";
import { requireAuth } from "../middlware/auth.js";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/check-token", requireAuth, checkToken);

export default router;


