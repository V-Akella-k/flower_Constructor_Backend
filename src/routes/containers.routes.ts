import { Router } from "express";
import { listContainers, addContainer, removeContainer, patchContainer } from "../controllers/containers.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", listContainers);
router.post("/", requireAdmin, addContainer);
router.patch("/:id", requireAdmin, patchContainer);
router.delete("/:id", requireAdmin, removeContainer);

export default router;