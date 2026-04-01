import { SERVICE_URL } from "../config/serviceUrl.js";

const API_KEY = process.env.SUPABASE_API_KEY;
if (!API_KEY) {
  throw new Error("SUPABASE_API_KEY is not set in .env");
}

const BASE_HEADERS: Record<string, string> = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  Accept: "application/json",
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

function headers(): Record<string, string> {
  return { ...BASE_HEADERS };
}

export async function sbGet<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase GET ${url} failed: ${res.status} ${res.statusText}\n${text}`);
  }
  return res.json() as Promise<T>;
}

export async function sbInsert<T = unknown>(url: string, body: unknown): Promise<T> {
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
  return (Array.isArray(data) ? data[0] : data) as T;
}

export async function sbUpsert<T = unknown>(url: string, body: unknown): Promise<T> {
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
  return (Array.isArray(data) ? data[0] : data) as T;
}

export async function sbPatch<T = unknown>(url: string, body: unknown): Promise<T> {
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
  return (Array.isArray(data) ? data[0] : data) as T;
}

export async function sbDelete(url: string): Promise<void> {
  const res = await fetch(url, { method: "DELETE", headers: headers() });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase DELETE ${url} failed: ${res.status} ${res.statusText}\n${text}`);
  }
}

export { SERVICE_URL };