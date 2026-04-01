import { Router } from "express";
import { loginAdmin, me } from "../controllers/admin.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.post("/login", loginAdmin);
router.get("/me", requireAdmin, me);

export default router;