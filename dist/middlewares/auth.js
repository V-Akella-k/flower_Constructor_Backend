import jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();
const secretFromEnv = process.env.JWT_SECRET;
if (!secretFromEnv) {
    throw new Error("JWT_SECRET is not set in .env");
}
const JWT_SECRET = secretFromEnv;
export function requireAdmin(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing or invalid Authorization header" });
    }
    const token = auth.slice("Bearer ".length);
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.admin = payload;
        next();
    }
    catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
export function signAdminToken(payload) {
    const raw = process.env.JWT_EXPIRES_IN;
    const defaultExp = "12h";
    let expiresIn = defaultExp;
    if (raw) {
        const asNum = Number(raw);
        expiresIn = Number.isFinite(asNum)
            ? asNum
            : raw;
    }
    const options = { expiresIn };
    return jwt.sign(payload, JWT_SECRET, options);
}
