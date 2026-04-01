import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";
const base = SERVICE_URL.FLOWERS;
export async function getFlowers() {
    return sbGet(`${base}?select=*`);
}
export async function createFlower(item) {
    return sbInsert(base, item);
}
export async function updateFlower(id, patch) {
    const url = `${base}?flower_id=eq.${id}`;
    return sbPatch(url, patch);
}
export async function deleteFlower(id) {
    const url = `${base}?flower_id=eq.${id}`;
    return sbDelete(url);
}
