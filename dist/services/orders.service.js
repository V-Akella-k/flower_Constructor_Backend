import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";
const base = SERVICE_URL.ORDERS;
export async function getOrders() {
    return sbGet(`${base}?select=*`);
}
export async function createOrder(item) {
    return sbInsert(base, item);
}
export async function updateOrder(id, patch) {
    const url = `${base}?order_id=eq.${id}`;
    return sbPatch(url, patch);
}
export async function deleteOrder(id) {
    const url = `${base}?order_id=eq.${id}`;
    return sbDelete(url);
}
