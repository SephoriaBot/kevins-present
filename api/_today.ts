// Returns "today" as YYYY-MM-DD in the configured timezone.
// Set APP_FAKE_TODAY (testing only) to pretend it is a different date.
export function todayString(): string {
  const fake = process.env.APP_FAKE_TODAY;
  if (fake && /^\d{4}-\d{2}-\d{2}$/.test(fake)) return fake;

  const timeZone = process.env.APP_TIMEZONE || "America/New_York";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
