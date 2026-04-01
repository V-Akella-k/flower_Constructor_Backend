import { Router } from "express";
import { listFlowers, addFlower, removeFlower, patchFlower } from "../controllers/flowers.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", listFlowers);
router.post("/", requireAdmin, addFlower);
router.patch("/:id", requireAdmin, patchFlower);
router.delete("/:id", requireAdmin, removeFlower);

export default router;