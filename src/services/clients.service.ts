import type { Client } from "../types/client.types.js";
import { SERVICE_URL } from "../config/serviceUrl.js";
import { sbGet, sbInsert } from "./supabase.service.js";

export async function fetchClients() {
  const url = `${SERVICE_URL.CLIENTS}?select=*`;
  return sbGet(url);
}

export async function insertClient(clientData: Client) {
  const url = SERVICE_URL.CLIENTS;
  // в БД: name, company, mail, phone
  return sbInsert(url, {
    name: clientData.name,
    company: clientData.company,
    mail: clientData.email,
    phone: clientData.phone
  });
}