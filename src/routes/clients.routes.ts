import { Router } from "express";
import { createClient, getClients } from "../controllers/clients.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", requireAdmin, getClients);
router.post("/", createClient);

export default router;