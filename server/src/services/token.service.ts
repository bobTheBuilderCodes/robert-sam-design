import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAdminToken(payload: { userId: string; email: string }) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
}
