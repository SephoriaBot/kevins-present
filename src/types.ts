export type LockedDay = {
  day: number;
  date: string; // YYYY-MM-DD
  unlocked: false;
};

export type OpenDay = {
  day: number;
  date: string; // YYYY-MM-DD
  unlocked: true;
  prompt: string;
  answer: string;
  spotifyUrl: string;
  photo?: string; // URL path, e.g. /media/d3-k8x2.jpg
  photoCaption?: string;
  voice?: string; // URL path, e.g. /media/d5-q7m1.m4a
  playlist?: string; // Spotify playlist link (last day)
};

export type DayInfo = LockedDay | OpenDay;

export type DaysResponse = {
  today: string; // YYYY-MM-DD
  days: DayInfo[];
};
