// api/_days.ts
// THIS IS THE FILE YOU EDIT.
// For each day, fill in:
//   - answer:     your handwritten-style response to the prompt
//   - spotifyUrl: a Spotify track link, e.g. "https://open.spotify.com/track/XXXXXXXX"
//
// The leading underscore keeps Vercel from turning this into a public route,
// and it only runs on the server, so unreleased days are never sent to the browser.

export type Day = {
  day: number;        // 1 to 32 (0 is the test day)
  date: string;       // YYYY-MM-DD (unlocks at midnight on this date)
  prompt: string;     // the fill-in-the-blank line
  answer: string;     // YOUR answer goes here
  spotifyUrl: string; // YOUR song goes here
};

export const DAYS: Day[] = [
  // TEST DAY: delete this whole line before December 25.
  { day: 0,  date: "2026-12-17", prompt: "This is a test page. The thing I love most about testing is ____.", answer: "If you can read this, the unlock works and this is how my handwriting will look.", spotifyUrl: "https://open.spotify.com/track/13RtnlcO9A13AX6oaoRZLk?si=z8uONTFFQoSy2nUQlB-4tw&utm_source=copy-link" },
  { day: 1,  date: "2026-12-25", prompt: "Merry Christmas. The first thing I ever noticed about you was ____.", answer: "", spotifyUrl: "" },
  { day: 2,  date: "2026-12-26", prompt: "My favorite memory of us so far is ____.", answer: "", spotifyUrl: "" },
  { day: 3,  date: "2026-12-27", prompt: "You make me laugh the hardest when ____.", answer: "", spotifyUrl: "" },
  { day: 4,  date: "2026-12-28", prompt: "A tiny thing you do that I secretly adore: ____.", answer: "", spotifyUrl: "" },
  { day: 5,  date: "2026-12-29", prompt: "The moment I knew I was falling for you was ____.", answer: "", spotifyUrl: "" },
  { day: 6,  date: "2026-12-30", prompt: "If I could give you anything, it would be ____ because ____.", answer: "", spotifyUrl: "" },
  { day: 7,  date: "2026-12-31", prompt: "This year, I'm most grateful that ____.", answer: "", spotifyUrl: "" },
  { day: 8,  date: "2027-01-01", prompt: "My wish for us in the new year is ____.", answer: "", spotifyUrl: "" },
  { day: 9,  date: "2027-01-02", prompt: "Something you taught me without even trying: ____.", answer: "", spotifyUrl: "" },
  { day: 10, date: "2027-01-03", prompt: "The song that always reminds me of you is ____ because ____.", answer: "", spotifyUrl: "" },
  { day: 11, date: "2027-01-04", prompt: "I love how you ____ when you think no one is watching.", answer: "", spotifyUrl: "" },
  { day: 12, date: "2027-01-05", prompt: "Our perfect lazy day would be ____.", answer: "", spotifyUrl: "" },
  { day: 13, date: "2027-01-06", prompt: "Three words that describe you: ____, ____, ____.", answer: "", spotifyUrl: "" },
  { day: 14, date: "2027-01-07", prompt: "A moment you made me feel completely safe: ____.", answer: "", spotifyUrl: "" },
  { day: 15, date: "2027-01-08", prompt: "Something I want us to try together this year: ____.", answer: "", spotifyUrl: "" },
  { day: 16, date: "2027-01-09", prompt: "My favorite thing about your smile is ____.", answer: "", spotifyUrl: "" },
  { day: 17, date: "2027-01-10", prompt: "Our favorite meal together is ____.", answer: "", spotifyUrl: "" },
  { day: 18, date: "2027-01-11", prompt: "A place I'd love to take you someday: ____.", answer: "", spotifyUrl: "" },
  { day: 19, date: "2027-01-12", prompt: "You're braver than you think. I saw it when ____.", answer: "", spotifyUrl: "" },
  { day: 20, date: "2027-01-13", prompt: "Something you said once that I still think about: ____.", answer: "", spotifyUrl: "" },
  { day: 21, date: "2027-01-14", prompt: "If we had a theme song, it would be ____.", answer: "", spotifyUrl: "" },
  { day: 22, date: "2027-01-15", prompt: "What I admire most about how you treat people: ____.", answer: "", spotifyUrl: "" },
  { day: 23, date: "2027-01-16", prompt: "A silly inside joke of ours I'll never forget: ____.", answer: "", spotifyUrl: "" },
  { day: 24, date: "2027-01-17", prompt: "The thing I'm proudest of you for: ____.", answer: "", spotifyUrl: "" },
  { day: 25, date: "2027-01-18", prompt: "My favorite way to spend an evening with you: ____.", answer: "", spotifyUrl: "" },
  { day: 26, date: "2027-01-19", prompt: "When I'm having a hard day, thinking of ____ helps.", answer: "", spotifyUrl: "" },
  { day: 27, date: "2027-01-20", prompt: "Something about you that feels like home: ____.", answer: "", spotifyUrl: "" },
  { day: 28, date: "2027-01-21", prompt: "A dream I hope we chase together: ____.", answer: "", spotifyUrl: "" },
  { day: 29, date: "2027-01-22", prompt: "The way you make ordinary days feel special: ____.", answer: "", spotifyUrl: "" },
  { day: 30, date: "2027-01-23", prompt: "If I could relive one day with you, it would be ____.", answer: "", spotifyUrl: "" },
  { day: 31, date: "2027-01-24", prompt: "What I want you to remember when you've read all of these: ____.", answer: "", spotifyUrl: "" },
  { day: 32, date: "2027-01-25", prompt: "The last note, and the truest one: I love you because ____.", answer: "", spotifyUrl: "" },
];
