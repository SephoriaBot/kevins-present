// api/_days.ts
// THIS IS THE FILE YOU EDIT.
// For each day, fill in:
//   - answer:     your handwritten-style response to the prompt
//   - spotifyUrl: a Spotify track link, e.g. "https://open.spotify.com/track/XXXXXXXX"
//
// Optional extras for any day:
//   - photo:        file name of a picture you put in public/media (e.g. "d3-k8x2.jpg")
//   - photoCaption: short handwritten caption under the photo
//   - voice:        file name of a voice memo in public/media (e.g. "d5-q7m1.m4a")
//   - playlist:     Spotify playlist link, meant for the last day (day 15)
//
// Tip: give media files random-looking names. The names only reach the browser
// once a day unlocks, so unreleased photos and voice memos stay hidden.
//
// The leading underscore keeps Vercel from turning this into a public route,
// and it only runs on the server, so unreleased days are never sent to the browser.

export type Day = {
  day: number;        // 1 to 15 (0 is the test day)
  date: string;       // YYYY-MM-DD (unlocks at midnight on this date)
  prompt: string;     // the fill-in-the-blank line
  answer: string;     // YOUR answer goes here
  spotifyUrl: string; // YOUR song goes here
  photo?: string;       // optional: file in public/media
  photoCaption?: string; // optional: caption under the photo
  voice?: string;       // optional: voice memo file in public/media
  playlist?: string;    // optional: Spotify playlist link (use on day 15)
};

export const DAYS: Day[] = [
  // TEST DAY: delete this whole line before December 25.
  { day: 0, date: "2026-12-17", prompt: "This is a test page. The thing I love most about testing is ____.", answer: "If you can read this, the unlock works and this is how my handwriting will look.", spotifyUrl: "", photo: "sample.svg", photoCaption: "A caption goes here", voice: "sample.wav" },

  { day: 1, date: "2026-12-25", prompt: "Merry xmas!! This is your first note. The first thing I ever noticed about you was...", answer: "Your confidence and intelligence", spotifyUrl: "" },

  { day: 2, date: "2026-12-26", prompt: "Two things that make us a pretty good team are ____ and ____.", answer: "Your bravery and my caution", spotifyUrl: "" },

  { day: 3, date: "2026-12-27", prompt: "Three words I'd use to describe the way you make me feel: ____.", answer: "", spotifyUrl: "" },

  { day: 4, date: "2026-12-28", prompt: "Four little things about you that I hope you never change are ____.", answer: "", spotifyUrl: "" },

  { day: 5, date: "2026-12-29", prompt: "Five-star review: My favorite thing about dating you is ____.", answer: "", spotifyUrl: "" },

  { day: 6, date: "2026-12-30", prompt: "If we had six hours, no responsibilities, and nowhere to be, we'd ____.", answer: "", spotifyUrl: "" },

  { day: 7, date: "2026-12-31", prompt: "Seven days in a week, and my favorite kind of day is one where ____.", answer: "", spotifyUrl: "" },

  { day: 8, date: "2027-01-01", prompt: "Infinity looks like an eight lying down. One thing I hope we get to do together endlessly is ____.", answer: "", spotifyUrl: "" },

  { day: 9, date: "2027-01-02", prompt: "Cloud nine is supposed to be the happiest place. For me, it's ____.", answer: "", spotifyUrl: "" },

  { day: 10, date: "2027-01-03", prompt: "A perfect ten! One thing about you that gets a 10/10 from me is ____.", answer: "", spotifyUrl: "" },

  { day: 11, date: "2027-01-04", prompt: "11:11, make a wish. If I could wish one thing for you, it would be ____.", answer: "", spotifyUrl: "" },

  { day: 12, date: "2027-01-05", prompt: "Twelve months in a year. A little tradition I'd love for us to have every year is ____.", answer: "", spotifyUrl: "" },

  { day: 13, date: "2027-01-06", prompt: "Lucky number thirteen! One completely random reason I feel lucky to have you is ____.", answer: "", spotifyUrl: "" },

  { day: 14, date: "2027-01-07", prompt: "Fourteen days make two weeks. If I could plan our dream two-week getaway, we'd go ____.", answer: "", spotifyUrl: "" },

  { day: 15, date: "2027-01-08", prompt: "Fifteen notes, countless reasons, but if I had to put my love for you into one sentence: ____.", answer: "", spotifyUrl: "", playlist: "" },
];
