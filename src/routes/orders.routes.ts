import { Router } from "express";
import { listOrders, addOrder, removeOrder, patchOrder } from "../controllers/orders.controller.js";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", requireAdmin, listOrders);
router.post("/", requireAdmin, addOrder);
router.patch("/:id", requireAdmin, patchOrder);
router.delete("/:id", requireAdmin, removeOrder);

export default router;