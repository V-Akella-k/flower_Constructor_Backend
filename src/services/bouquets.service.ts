import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";

const base = SERVICE_URL.BOUQUETS;

export async function getBouquets() {
  return sbGet(`${base}?select=*`);
}

export async function createBouquet(item: { flower_id: number; container_id: number }) {
  return sbInsert(base, item);
}

export async function updateBouquet(id: number, patch: Partial<{ flower_id: number; container_id: number }>) {
  const url = `${base}?bouquet_id=eq.${id}`;
  return sbPatch(url, patch);
}

export async function deleteBouquet(id: number) {
  const url = `${base}?bouquet_id=eq.${id}`;
  return sbDelete(url);
}