import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DAYS } from "./_days.js";
import { ensureSchema, getDb } from "./_db.js";
import { todayString } from "./_today.js";
import { isAdmin } from "./_admin.js";

// Returns every day, but only includes the prompt, answer, song and media for
// days that have already unlocked. Future days are never sent to the browser.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const today = todayString();
  const admin = isAdmin(req);

  // Which days have been opened. If the database is unreachable, the notes
  // themselves still load.
  const opened = new Set<number>();
  try {
    await ensureSchema();
    const result = await getDb().execute("SELECT day FROM reads");
    for (const row of result.rows) {
      opened.add(Number(row.day));
    }
  } catch (err) {
    console.error("Could not load read status:", err);
  }

  const days = DAYS.map((d) => {
    if (!admin && d.date > today) {
      return { day: d.day, date: d.date, unlocked: false as const };
    }
    return {
      day: d.day,
      date: d.date,
      unlocked: true as const,
      prompt: d.prompt,
      answer: d.answer,
      spotifyUrl: d.spotifyUrl,
      photo: d.photo ? `/media/${d.photo}` : undefined,
      photoCaption: d.photoCaption || undefined,
      photo2: d.photo2 ? `/media/${d.photo2}` : undefined,
      photoCaption2: d.photoCaption2 || undefined,
      voice: d.voice ? `/media/${d.voice}` : undefined,
      playlist: d.playlist || undefined,
      poem: d.poem,
      read: opened.has(d.day),
    };
  });

  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ today, days, admin });
}