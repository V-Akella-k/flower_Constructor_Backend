import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";
const base = SERVICE_URL.BOUQUETS;
export async function getBouquets() {
    return sbGet(`${base}?select=*`);
}
export async function createBouquet(item) {
    return sbInsert(base, item);
}
export async function updateBouquet(id, patch) {
    const url = `${base}?bouquet_id=eq.${id}`;
    return sbPatch(url, patch);
}
export async function deleteBouquet(id) {
    const url = `${base}?bouquet_id=eq.${id}`;
    return sbDelete(url);
}
