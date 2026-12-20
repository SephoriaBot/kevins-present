import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DAYS } from "./_days.js";
import { ensureSchema, getDb } from "./_db.js";
import { todayString } from "./_today.js";
import { isAdmin } from "./_admin.js";

// Marks a day as read the first time it is opened.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Admin previews never count as him reading a day.
  if (isAdmin(req)) return res.status(200).json({ ok: true });

  const { day } = (req.body ?? {}) as { day?: unknown };
  if (typeof day !== "number" || !Number.isInteger(day)) {
    return res.status(400).json({ error: "Invalid request" });
  }

  const entry = DAYS.find((d) => d.day === day);
  if (!entry || entry.date > todayString()) {
    return res.status(403).json({ error: "That day has not unlocked yet" });
  }

  try {
    await ensureSchema();
    await getDb().execute({
      sql: "INSERT OR IGNORE INTO reads (day, opened_at) VALUES (?, ?)",
      args: [day, new Date().toISOString()],
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Could not save read status:", err);
    return res.status(500).json({ error: "Could not save" });
  }
}