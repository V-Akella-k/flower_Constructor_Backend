import * as dotenv from "dotenv";
dotenv.config();
const supabaseUrl = process.env.SUPABASE_URL; // e.g. https://PROJECT.supabase.co/rest/v1/
if (!supabaseUrl) {
    throw new Error("SUPABASE_URL не задан. Должен указывать на REST endpoint, например: https://<project>.supabase.co/rest/v1/");
}
export const SERVICE_URL = {
    CLIENTS: supabaseUrl + "clients",
    ADMIN: supabaseUrl + "admin",
    FLOWERS: supabaseUrl + "flowers",
    CONTAINERS: supabaseUrl + "containers",
    BOUQUETS: supabaseUrl + "bouquets",
    ORDERS: supabaseUrl + "orders"
};
