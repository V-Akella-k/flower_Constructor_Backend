import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";

const base = SERVICE_URL.FLOWERS;

export async function getFlowers() {
  return sbGet(`${base}?select=*`);
}

export async function createFlower(item: { name: string; img?: string; model_link?: string; color?: string }) {
  return sbInsert(base, item);
}

export async function updateFlower(
  id: number,
  patch: Partial<{ name: string; img: string; model_link: string; color: string }>
) {
  const url = `${base}?flower_id=eq.${id}`;
  return sbPatch(url, patch);
}

export async function deleteFlower(id: number) {
  const url = `${base}?flower_id=eq.${id}`;
  return sbDelete(url);
}