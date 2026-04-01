import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";

const base = SERVICE_URL.CONTAINERS;

export async function getContainers() {
  return sbGet(`${base}?select=*`);
}

export async function createContainer(item: { name: string; img?: string; model_link?: string }) {
  return sbInsert(base, item);
}

export async function updateContainer(
  id: number,
  patch: Partial<{ name: string; img: string; model_link: string }>
) {
  const url = `${base}?container_id=eq.${id}`;
  return sbPatch(url, patch);
}

export async function deleteContainer(id: number) {
  const url = `${base}?container_id=eq.${id}`;
  return sbDelete(url);
}