// api/_days.ts
// THIS IS THE FILE YOU EDIT.
// For each day, fill in:
//   - answer:     your handwritten-style response to the prompt
//   - spotifyUrl: a Spotify track link, e.g. "https://open.spotify.com/track/XXXXXXXX"
//
// Optional extras for any day:
//   - photo:        file name of a picture you put in public/media (e.g. "d3-k8x2.jpg")
//   - photoCaption: short handwritten caption under the photo
//   - photo2:       file name of a second picture (shows under the first)
//   - photoCaption2: caption for the second picture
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
  photo2?: string;       // optional: second photo in public/media
  photoCaption2?: string; // optional: caption for the second photo
  voice?: string;       // optional: voice memo file in public/media
  playlist?: string;    // optional: Spotify playlist link (use on day 15)
};

export const DAYS: Day[] = [
  // Day 1: Can't Take My Eyes Off You
  { day: 1, date: "2026-12-25", prompt: "Merry xmas baby!! This is your first note. The first thing I ever noticed about you was ____.", answer: "your confidence, intelligence and leadership skills", spotifyUrl: "https://open.spotify.com/track/6ft9PAgNOjmZ2kFVP7LGqb", voice: "Dec25.m4a", photo: "modeling1.jpeg", photo2: "modeling2.png", photoCaption2: "Told you I used to weigh alot more" },

  // Day 2: Better Together, Jack Johnson
  { day: 2, date: "2026-12-26", prompt: "Note two. Two things that make us a pretty good team are ____ and ____.", answer: "your: bravery, practical skills, muscle, intelligence, leadership; and my: caution, technical skills, brains, book smarts, trust in you to follow your direction", spotifyUrl: "https://open.spotify.com/track/4VywXu6umkIQ2OS0m1I79y", photo: "rueselfie.jpeg", photoCaption: "You are the matching big spoon to my small spoon...the perfect height" },

  // Day 3: Home, Edward Sharpe & The Magnetic Zeros
  { day: 3, date: "2026-12-27", prompt: "Note three. Three words I'd use to describe the way you make me feel: ____, ____, and ____.", answer: "safe, understood, and loved", spotifyUrl: "https://open.spotify.com/track/2x1jP9BexWtOKudvuUHbaD", photo: "sephy.jpeg", photoCaption: "You are my home" },

  // Day 4: I Only Wanna Be with You, Hootie & the Blowfish
  { day: 4, date: "2026-12-28", prompt: "Note four. Four things about you that I hope you never change: ____.", answer: "the way you are kind to people and animals, how you go above and beyond in everything that you do, your constant patience with me, and your endless amounts of strange contextless photos", spotifyUrl: "https://open.spotify.com/track/1OFKUn2VLafrHj7ybnap0Q", voice: "Dec28.m4a" },

  // Day 5: You are the best thing.
  { day: 5, date: "2026-12-29", prompt: "Note five. Five-star review on dating you ____.", answer: "5/5 stars. would recommend if I had the capacity to share so will be gatekeeping instead. unbelievably patient, sweet, loving and playful. would not change a thing. showers me with snacks, coffee and affection.", spotifyUrl: "https://open.spotify.com/track/1jyddn36UN4tVsJGtaJfem", photo: "prettysky.jpeg", photoCaption: "U r THE BEST THING that ever happened 2 me" },

  // Day 6: Lovely Day, Bill Withers
  { day: 6, date: "2026-12-30", prompt: "Note six. If we had six hours with no responsibilities and nowhere to be, we'd ____.", answer: "be talking, eating and listening to music, looking up conspiracy theories and bigfoot sounds, all naked", spotifyUrl: "https://open.spotify.com/track/0bRXwKfigvpKZUurwqAlEh", photo: "modeling3.jpg" },

  // Day 7: Sunday Best, Surfaces
  { day: 7, date: "2026-12-31", prompt: "Happy new years eve baby. Here is your seventh note. Seven days in a week, and my favorite days are the ones where ____.", answer: "I get to see you, even in passing. make you happy and see you smile. hear about how you are and what you are thinking about", spotifyUrl: "https://open.spotify.com/track/1qYKWcEOrh2tM8PlgIm8K1", photo: "kittens.jpeg", photoCaption: "Rue and Ellie as kittens" },

  // Day 8: La Vie en Rose, Édith Piaf
  { day: 8, date: "2027-01-01", prompt: "Happy new year my love! Note eight. Infinity looks like an eight lying down. One thing I hope we get to do together endlessly is ____.", answer: "gaze into each others eyes and talk about anything and everything", spotifyUrl: "https://open.spotify.com/track/3lAun9V0YdTlCSIEXPvfsY", voice: "Jan1.m4a" },

  // Day 9: Cloud Nine, The Temptations
  { day: 9, date: "2027-01-02", prompt: "Note nine. Cloud nine is supposed to be the happiest place. For me, cloud nine is ____.", answer: "the moment you walk up to fix every problem and everything feels easier", spotifyUrl: "https://open.spotify.com/track/1A8gqfrso63AC4XVW6DTTw", photo: "cloud9.jpg", photoCaption: "Being with you is like a dream" },

  // Day 10: Leader of the Band, Dan Fogelberg
  { day: 10, date: "2027-01-03", prompt: "Note ten. One thing about you that gets a 10/10 from me is ____.", answer: "the way you run things, lead, guide, teach and support. you are a wonderful leader", spotifyUrl: "https://open.spotify.com/track/3O4s2m47MFhnGqmpkjoKYk", photo: "ellietail.jpeg" },

  // Day 11: I Hope You Dance, Lee Ann Womack
  { day: 11, date: "2027-01-04", prompt: "Note eleven. 11:11 is the time to make a wish. If I could wish one thing for you, it would be ____.", answer: "that every good thing you work toward finds its way back to you, and that you always feel as loved as you make other people feel", spotifyUrl: "https://open.spotify.com/track/65B1tEOv5W294uCKbmEcFV", photo: "catcuddling.jpeg", photoCaption: "You n Me" },

  // Day 12: Adventure of a Lifetime, Coldplay
  { day: 12, date: "2027-01-05", prompt: "Note twelve. Twelve months in a year. A little tradition I'd love for us to have every year is ____.", answer: "take a trip somewhere new together to share new experiences, see new animals, and learn new things", spotifyUrl: "https://open.spotify.com/track/69uxyAqqPIsUyTO8txoP2M", photo: "catboxing.jpeg" },

  // Day 13: You're My Best Friend, Queen
  { day: 13, date: "2027-01-06", prompt: "Lucky note thirteen! One completely random reason I feel lucky to have you is ____.", answer: "you always know when I need a snack, and how to redirect me when i'm upset", spotifyUrl: "https://open.spotify.com/track/46gybz6M2g4oiVvt1aWOV4", voice: "Jan6.m4a" },

  // Day 14: Take Me Home, Country Roads, John Denver
  { day: 14, date: "2027-01-07", prompt: "Note fourteen. Fourteen days make two weeks. If I could plan our dream two-week getaway, we'd go to ____.", answer: "our mountain house with the giant cat sanctuary we are going to build, where nobody can bother us", spotifyUrl: "https://open.spotify.com/track/1YYhDizHx7PnDhAhko6cDS", photo: "mountainhouse.jpg", photoCaption: "Our sanctuary cat mountain house", photo2: "snugglyrue.jpeg" },

  // Day 15: Can't Help Falling in Love, Elvis Presley
  { day: 15, date: "2027-01-08", prompt: "Fifteen notes, countless reasons. If I had to put my love for you into one sentence, it would be: ____.", answer: "If I could only pick one thing that made me smile for the rest of my life it would be you. I hope you enjoyed your notes and this final playlist my love!", spotifyUrl: "https://open.spotify.com/track/44AyOl4qVkzS48vBsbNXaC", playlist: "https://open.spotify.com/playlist/33y5Eal3XWISBB4jl5ktVr" },
];