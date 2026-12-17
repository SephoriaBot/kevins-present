import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DAYS } from "./_days.js";
import { todayString } from "./_today.js";

// Returns every day, but only includes the prompt, answer, song and media for
// days that have already unlocked. Future days are never sent to the browser.
export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const today = todayString();

  const days = DAYS.map((d) => {
    if (d.date > today) {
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
      voice: d.voice ? `/media/${d.voice}` : undefined,
      playlist: d.playlist || undefined,
    };
  });

  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ today, days });
}
