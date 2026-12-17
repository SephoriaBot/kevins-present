import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DAYS } from "./_days.js";
import { ensureSchema, getDb } from "./_db.js";
import { todayString } from "./_today.js";

const MAX_LENGTH = 1500;

// Saves (or clears) his written reply for a day that has already unlocked.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { day, body } = (req.body ?? {}) as { day?: unknown; body?: unknown };

  if (typeof day !== "number" || !Number.isInteger(day) || typeof body !== "string") {
    return res.status(400).json({ error: "Invalid request" });
  }

  const entry = DAYS.find((d) => d.day === day);
  if (!entry || entry.date > todayString()) {
    return res.status(403).json({ error: "That day has not unlocked yet" });
  }

  const text = body.trim().slice(0, MAX_LENGTH);

  try {
    await ensureSchema();
    const db = getDb();
    if (text === "") {
      await db.execute({ sql: "DELETE FROM replies WHERE day = ?", args: [day] });
    } else {
      await db.execute({
        sql: `INSERT INTO replies (day, body, updated_at) VALUES (?, ?, ?)
              ON CONFLICT(day) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at`,
        args: [day, text, new Date().toISOString()],
      });
    }
    return res.status(200).json({ ok: true, reply: text });
  } catch (err) {
    console.error("Could not save reply:", err);
    return res.status(500).json({ error: "Could not save" });
  }
}
