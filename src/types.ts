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
  reply: string;
};

export type DayInfo = LockedDay | OpenDay;

export type DaysResponse = {
  today: string; // YYYY-MM-DD
  days: DayInfo[];
};
