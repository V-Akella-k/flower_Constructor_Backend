import type { Request, Response } from "express";
import { getContainers, createContainer, deleteContainer, updateContainer } from "../services/containers.service.js";

export async function listContainers(_req: Request, res: Response) {
  try {
    const items = await getContainers();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка получения контейнеров" });
  }
}

export async function addContainer(req: Request, res: Response) {
  try {
    const item = await createContainer(req.body);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка добавления контейнера" });
  }
}

export async function patchContainer(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const item = await updateContainer(id, req.body);
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка обновления контейнера" });
  }
}

export async function removeContainer(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await deleteContainer(id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка удаления контейнера" });
  }
}