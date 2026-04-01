import type { Request, Response, NextFunction } from "express";
import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();

const secretFromEnv = process.env.JWT_SECRET;
if (!secretFromEnv) {
  throw new Error("JWT_SECRET is not set in .env");
}
const JWT_SECRET: Secret = secretFromEnv as Secret;

export interface AdminJWTPayload {
  admin_id: number;
  login: string;
  name?: string;
  iat?: number;
  exp?: number;
}

declare global {
  namespace Express {
    interface Request { admin?: AdminJWTPayload; }
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or invalid Authorization header" });
  }
  const token = auth.slice("Bearer ".length);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as AdminJWTPayload;
    req.admin = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export function signAdminToken(payload: Omit<AdminJWTPayload, "iat" | "exp">): string {
  const raw = process.env.JWT_EXPIRES_IN;
  const defaultExp = "12h" as const;
  let expiresIn: SignOptions["expiresIn"] = defaultExp;

  if (raw) {
    const asNum = Number(raw);
    expiresIn = Number.isFinite(asNum)
      ? asNum
      : (raw as unknown as SignOptions["expiresIn"]);
  }

  const options: SignOptions = { expiresIn };
  return jwt.sign(payload, JWT_SECRET, options);
}