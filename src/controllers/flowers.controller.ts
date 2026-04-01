import type { Request, Response } from "express";
import { getFlowers, createFlower, deleteFlower, updateFlower } from "../services/flowers.service.js";

export async function listFlowers(_req: Request, res: Response) {
  try {
    const items = await getFlowers();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка получения цветов" });
  }
}

export async function addFlower(req: Request, res: Response) {
  try {
    const item = await createFlower(req.body);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка добавления цветка" });
  }
}

export async function patchFlower(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const item = await updateFlower(id, req.body);
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка обновления цветка" });
  }
}

export async function removeFlower(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await deleteFlower(id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка удаления цветка" });
  }
}