import { useCallback, useEffect, useState, type ReactNode } from "react";
import { CONFIG } from "./lib/config";
import Fireflies from "./components/Fireflies";
import SpotifyPlayer from "./components/SpotifyPlayer";
import type { DayInfo, DaysResponse, OpenDay } from "./types";

function formatDate(iso: string, options: Intl.DateTimeFormatOptions): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", options);
}

const isOpen = (d: DayInfo): d is OpenDay => d.unlocked;

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Fireflies />
      <main className="page">{children}</main>
    </>
  );
}

function CheckBadge() {
  return (
    <svg className="check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path
        d="M4.5 8.3l2.3 2.3 4.7-4.9"
        fill="none"
        stroke="var(--check-mark, #fffef9)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="lock" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function DayPage({
  day,
  prev,
  next,
  onBack,
  onGo,
}: {
  day: OpenDay;
  prev?: OpenDay;
  next?: OpenDay;
  onBack: () => void;
  onGo: (n: number) => void;
}) {
  const parts = day.prompt.split(/(_{2,})/);

  return (
    <Shell>
      <button className="btn btn-quiet back" onClick={onBack}>
        Back to all days
      </button>

      <article className="sheet">
        <p className="sheet-date">{formatDate(day.date, { weekday: "long", month: "long", day: "numeric" })}</p>

        <h2 className="prompt">
          {parts.map((part, i) =>
            /^_{2,}$/.test(part) ? <span className="blank" key={i} /> : <span key={i}>{part}</span>
          )}
        </h2>

        {day.answer ? (
          <p className="answer">{day.answer}</p>
        ) : (
          <p className="answer answer-empty">This page is still being written.</p>
        )}

        {CONFIG.from && (
          <p className="signoff">
            {CONFIG.signOff}
            <br />
            {CONFIG.from}
          </p>
        )}

        {day.poem && (
          <section className="poem">
            <h3>{day.poem.title}</h3>
            <p className="poem-poet">{day.poem.poet}</p>
            <p className="poem-text">{day.poem.text}</p>
          </section>
        )}

        {day.photo && (
          <figure className="polaroid">
            <img src={day.photo} alt={day.photoCaption || "A photo of us"} loading="lazy" />
            {day.photoCaption && <figcaption>{day.photoCaption}</figcaption>}
          </figure>
        )}

        {day.photo2 && (
          <figure className="polaroid">
            <img src={day.photo2} alt={day.photoCaption2 || "A photo of us"} loading="lazy" />
            {day.photoCaption2 && <figcaption>{day.photoCaption2}</figcaption>}
          </figure>
        )}

        {day.voice && (
          <div className="voice">
            <p>Press play to hear me</p>
            <audio controls preload="none" src={day.voice} />
          </div>
        )}

        <SpotifyPlayer url={day.spotifyUrl} />

        {day.playlist && (
          <section className="playlist-block">
            <h3>Every song, together</h3>
            <SpotifyPlayer url={day.playlist} title="All the songs in one playlist" />
          </section>
        )}
      </article>

      <nav className="pager" aria-label="Other days">
        <button className="btn btn-quiet" disabled={!prev} onClick={() => prev && onGo(prev.day)}>
          Previous day
        </button>
        <button className="btn btn-quiet" disabled={!next} onClick={() => next && onGo(next.day)}>
          Next day
        </button>
      </nav>
    </Shell>
  );
}

const ADMIN_STORAGE_KEY = "present-admin-key";

function getAdminKey(): string {
  try {
    return localStorage.getItem(ADMIN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

// Visit the site once with ?admin=YOUR_KEY and it is remembered on this device.
// The key is removed from the address bar right away.
function captureAdminKeyFromUrl(): void {
  try {
    const url = new URL(window.location.href);
    const key = url.searchParams.get("admin");
    if (key) {
      localStorage.setItem(ADMIN_STORAGE_KEY, key);
      url.searchParams.delete("admin");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  } catch {
    // Storage blocked: admin mode just will not turn on.
  }
}

export default function App() {
  const [data, setData] = useState<DaysResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      captureAdminKeyFromUrl();
      const key = getAdminKey();
      const res = await fetch("/api/days", {
        cache: "no-store",
        headers: key ? { "x-admin-key": key } : {},
      });
      if (!res.ok) throw new Error(String(res.status));
      setData((await res.json()) as DaysResponse);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    load();
    // Re-check when the tab comes back into view, so a new day appears at
    // midnight and read status stays current.
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [load]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selected]);

  if (failed && !data) {
    return (
      <Shell>
        <p className="message">The notes could not load. Check your connection and refresh the page.</p>
      </Shell>
    );
  }

  if (!data) {
    return (
      <Shell>
        <p className="message">Opening…</p>
      </Shell>
    );
  }

  // Opening a day marks it as read in the database.
  const openDayPage = (n: number) => {
    setSelected(n);
    const target = data.days.find((d) => d.day === n);
    if (data.admin) return; // admin previews never mark days as read
    if (!target || !isOpen(target) || target.read) return;

    setData({
      ...data,
      days: data.days.map((d) => (d.day === n && isOpen(d) ? { ...d, read: true } : d)),
    });
    fetch("/api/read", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day: n }),
    }).catch(() => {
      // If saving fails, the next load simply shows it as unread again.
    });
  };

  const openDays = data.days.filter(isOpen);
  const selectedIndex = openDays.findIndex((d) => d.day === selected);

  if (selectedIndex !== -1) {
    return (
      <DayPage
        key={openDays[selectedIndex].day}
        day={openDays[selectedIndex]}
        prev={openDays[selectedIndex - 1]}
        next={openDays[selectedIndex + 1]}
        onBack={() => setSelected(null)}
        onGo={openDayPage}
      />
    );
  }

  const leaveAdmin = () => {
    try {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSelected(null);
    load();
  };

  const firstDate = data.days[0]?.date;
  const notStarted = openDays.length === 0 && firstDate;

  return (
    <Shell>
      {data.admin && (
        <p className="message">
          Preview mode: every day is open and nothing you open counts as read.{" "}
          <button className="btn btn-quiet" onClick={leaveAdmin}>
            Leave preview
          </button>
        </p>
      )}

      <header className="masthead">
        <h1>{CONFIG.title}</h1>
        <p className="subtitle">{CONFIG.subtitle}</p>
        <p className="intro">{CONFIG.intro}</p>
      </header>

      {notStarted && (
        <p className="message">
          The first page opens on {formatDate(firstDate, { month: "long", day: "numeric" })}.
        </p>
      )}

      <ol className="grid">
        {data.days.map((d) => {
          const label = formatDate(d.date, { month: "short", day: "numeric" });
          if (!isOpen(d)) {
            return (
              <li key={d.day}>
                <button className="cell locked" disabled aria-label={`Day ${d.day}, opens ${label}`}>
                  <LockIcon />
                  <span className="when">{label}</span>
                </button>
              </li>
            );
          }
          const isToday = d.date === data.today;
          return (
            <li key={d.day}>
              <button
                className={`cell open${isToday ? " today" : ""}${d.read ? " read" : ""}`}
                onClick={() => openDayPage(d.day)}
                aria-label={`Day ${d.day}, ${label}${isToday ? ", today" : ""}, ${d.read ? "read" : "not opened yet"}`}
              >
                <span className="num">{d.day}</span>
                <span className="when">{label}</span>
                {d.read ? <CheckBadge /> : <span className="dot" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
      </ol>

      {openDays.length > 0 && (
        <p className="legend" aria-hidden="true">
          <span>
            <i className="dot" /> not opened yet
          </span>
          <span>
            <CheckBadge /> read
          </span>
        </p>
      )}
    </Shell>
  );
}