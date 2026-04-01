import postgres from "postgres";
import * as dotenv from 'dotenv';
dotenv.config();
const { DATABASE_URL } = process.env;
if (!DATABASE_URL) {
    throw new Error("DATABASE_URL не задана в .env");
}
const db = postgres(DATABASE_URL, { ssl: { rejectUnauthorized: false } });
export default db;
//# sourceMappingURL=db.js.map