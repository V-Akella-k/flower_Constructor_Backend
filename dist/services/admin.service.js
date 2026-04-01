import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet } from "./supabase.service.js";
export async function findAdminByLogin(login) {
    const url = `${SERVICE_URL.ADMIN}?login=eq.${encodeURIComponent(login)}&select=*`;
    const list = await sbGet(url);
    return list.length ? list[0] : null;
}
// простое сравнение строк
export async function verifyPassword(dbValue, input) {
    return dbValue === input;
}
// для реализации варианта с bcrypt-хэш пароля
// export async function verifyPassword(hashed: string, plain: string): Promise<boolean> {
//   return bcrypt.compare(plain, hashed);
// }
