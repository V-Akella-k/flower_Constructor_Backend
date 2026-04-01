import type { Request, Response } from "express";
import { findAdminByLogin, verifyPassword } from "../services/admin.service.js";
import { signAdminToken } from "../middlewares/auth.js";

export async function loginAdmin(req: Request, res: Response) {
  try {
    const { login, password } = req.body || {};
    if (!login || !password) {
      return res.status(400).json({ message: "Login и password обязательны" });
    }

    const admin = await findAdminByLogin(login);
    if (!admin) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const ok = await verifyPassword(admin.password, password);
    if (!ok) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const token = signAdminToken({ admin_id: admin.admin_id, login: admin.login, name: admin.name });
    res.json({ token, admin: { admin_id: admin.admin_id, name: admin.name, login: admin.login } });
  } catch (err) {
    console.error("loginAdmin error", err);
    res.status(500).json({ message: "Ошибка входа" });
  }
}

export async function me(req: Request, res: Response) {
  return res.json({ admin: req.admin });
}