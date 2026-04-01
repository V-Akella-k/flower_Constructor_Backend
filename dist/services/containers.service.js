import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert, sbDelete, sbPatch } from "./supabase.service.js";
const base = SERVICE_URL.CONTAINERS;
export async function getContainers() {
    return sbGet(`${base}?select=*`);
}
export async function createContainer(item) {
    return sbInsert(base, item);
}
export async function updateContainer(id, patch) {
    const url = `${base}?container_id=eq.${id}`;
    return sbPatch(url, patch);
}
export async function deleteContainer(id) {
    const url = `${base}?container_id=eq.${id}`;
    return sbDelete(url);
}
