import { getBouquets, createBouquet, deleteBouquet, updateBouquet } from "../services/bouquets.service.js";
export async function listBouquets(_req, res) {
    try {
        const items = await getBouquets();
        res.json(items);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Ошибка получения букетов" });
    }
}
export async function addBouquet(req, res) {
    try {
        const item = await createBouquet(req.body);
        res.status(201).json(item);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Ошибка добавления букета" });
    }
}
export async function patchBouquet(req, res) {
    try {
        const id = Number(req.params.id);
        const item = await updateBouquet(id, req.body);
        res.json(item);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Ошибка обновления букета" });
    }
}
export async function removeBouquet(req, res) {
    try {
        const id = Number(req.params.id);
        await deleteBouquet(id);
        res.json({ ok: true });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Ошибка удаления букета" });
    }
}
