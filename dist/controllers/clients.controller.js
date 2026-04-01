import { fetchClients, insertClient } from "../services/clients.service.js";
import { isEmail, isPhoneValid, normalizePhone, required } from "../utils/validation.js";
export async function getClients(_req, res) {
    try {
        const clients = await fetchClients();
        res.json(clients);
    }
    catch (error) {
        console.error("Ошибка получения клиентов:", error);
        res.status(500).send("Ошибка при получении клиентов");
    }
}
// Публичная форма заявки
export async function createClient(req, res) {
    try {
        const { name, company, email, phone } = req.body || {};
        if (!required(name))
            return res.status(400).json({ ok: false, message: "Укажите имя" });
        if (!required(email) || !isEmail(email))
            return res.status(400).json({ ok: false, message: "Некорректный email" });
        if (!required(phone))
            return res.status(400).json({ ok: false, message: "Укажите телефон" });
        const normalizedPhone = normalizePhone(String(phone));
        if (!isPhoneValid(normalizedPhone))
            return res.status(400).json({ ok: false, message: "Некорректный телефон" });
        const newClient = await insertClient({ name, company, email, phone: normalizedPhone });
        return res
            .status(201)
            .json({ ok: true, message: "Заявка принята. Мы свяжемся с вами!", client: newClient });
    }
    catch (error) {
        console.error("Ошибка создания клиента:", error);
        return res.status(500).json({ ok: false, message: "Ошибка при создании клиента" });
    }
}
