import { SERVICE_URL } from "../config/serviceUrl.js";
const API_KEY = process.env.SUPABASE_API_KEY;
if (!API_KEY) {
    throw new Error("SUPABASE_API_KEY is not set in .env");
}
const BASE_HEADERS = {
    apikey: API_KEY,
    Authorization: `Bearer ${API_KEY}`,
    Accept: "application/json",
    "Content-Type": "application/json",
    Prefer: "return=representation",
};
function headers() {
    return { ...BASE_HEADERS };
}
export async function sbGet(url) {
    const res = await fetch(url, { headers: headers() });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Supabase GET ${url} failed: ${res.status} ${res.statusText}\n${text}`);
    }
    return res.json();
}
export async function sbInsert(url, body) {
    const res = await fetch(url, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Supabase INSERT ${url} failed: ${res.status} ${res.statusText}\n${text}`);
    }
    const data = await res.json();
    return (Array.isArray(data) ? data[0] : data);
}
export async function sbUpsert(url, body) {
    const res = await fetch(url, {
        method: "POST",
        headers: { ...headers(), Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Supabase UPSERT ${url} failed: ${res.status} ${res.statusText}\n${text}`);
    }
    const data = await res.json();
    return (Array.isArray(data) ? data[0] : data);
}
export async function sbPatch(url, body) {
    const res = await fetch(url, {
        method: "PATCH",
        headers: headers(),
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Supabase PATCH ${url} failed: ${res.status} ${res.statusText}\n${text}`);
    }
    const data = await res.json();
    return (Array.isArray(data) ? data[0] : data);
}
export async function sbDelete(url) {
    const res = await fetch(url, { method: "DELETE", headers: headers() });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Supabase DELETE ${url} failed: ${res.status} ${res.statusText}\n${text}`);
    }
}
export { SERVICE_URL };
