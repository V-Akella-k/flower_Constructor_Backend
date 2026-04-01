import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";

const base = SERVICE_URL.ORDERS;

export async function getOrders() {
  return sbGet(`${base}?select=*`);
}

export async function createOrder(item: { client_id: number; date?: string; confirmed?: boolean }) {
  return sbInsert(base, item);
}

export async function updateOrder(
  id: number,
  patch: Partial<{ client_id: number; date: string; confirmed: boolean }>
) {
  const url = `${base}?order_id=eq.${id}`;
  return sbPatch(url, patch);
}

export async function deleteOrder(id: number) {
  const url = `${base}?order_id=eq.${id}`;
  return sbDelete(url);
}