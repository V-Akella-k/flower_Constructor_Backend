import type { Request, Response } from "express";
import { getOrders, createOrder, deleteOrder, updateOrder } from "../services/orders.service.js";

export async function listOrders(_req: Request, res: Response) {
  try {
    const items = await getOrders();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка получения заказов" });
  }
}

export async function addOrder(req: Request, res: Response) {
  try {
    const item = await createOrder(req.body);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка добавления заказа" });
  }
}

export async function patchOrder(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const item = await updateOrder(id, req.body);
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка обновления заказа" });
  }
}

export async function removeOrder(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await deleteOrder(id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка удаления заказа" });
  }
}