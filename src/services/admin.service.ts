import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet } from "./supabase.service.js";
//import bcrypt from "bcryptjs";

export interface Admin {
  admin_id: number;
  name: string;
  login: string;
  password: string; // plain-text (можно заменить на bcrypt-хэш)
}

export async function findAdminByLogin(login: string): Promise<Admin | null> {
  const url = `${SERVICE_URL.ADMIN}?login=eq.${encodeURIComponent(login)}&select=*`;
  const list = await sbGet<Admin[]>(url);
  return list.length ? list[0] : null;
}

// простое сравнение строк
export async function verifyPassword(dbValue: string, input: string): Promise<boolean> {
  return dbValue === input;
}

// для реализации варианта с bcrypt-хэш пароля
// export async function verifyPassword(hashed: string, plain: string): Promise<boolean> {
//   return bcrypt.compare(plain, hashed);
// }