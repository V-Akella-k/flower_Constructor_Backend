import { Router } from "express";
import { listBouquets, addBouquet, removeBouquet, patchBouquet } from "../controllers/bouquets.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", listBouquets);
router.post("/", requireAdmin, addBouquet);
router.patch("/:id", requireAdmin, patchBouquet);
router.delete("/:id", requireAdmin, removeBouquet);

export default router;