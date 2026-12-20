import { timingSafeEqual } from "node:crypto";
import type { VercelRequest } from "@vercel/node";

// True only when the request carries the secret PRESENT_ADMIN_KEY (set in Vercel).
// If PRESENT_ADMIN_KEY is missing or too short, admin mode is simply switched off.
export function isAdmin(req: VercelRequest): boolean {
  const secret = process.env.PRESENT_ADMIN_KEY;
  if (!secret || secret.length < 8) return false;

  const sent = req.headers["x-admin-key"];
  if (typeof sent !== "string") return false;

  const a = Buffer.from(sent);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}