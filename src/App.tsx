import { useCallback, useEffect, useState } from "react";
import { CONFIG } from "./lib/config";
import Sprig from "./components/Sprig";
import SpotifyPlayer from "./components/SpotifyPlayer";
import type { DayInfo, DaysResponse, OpenDay } from "./types";

function formatDate(iso: string, options: Intl.DateTimeFormatOptions): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", options);
}

const isOpen = (d: DayInfo): d is OpenDay => d.unlocked;

type SaveStatus = "idle" | "saving" | "saved" | "error";

function DayPage({
  day,
  prev,
  next,
  onBack,
  onGo,
  onSaved,
}: {
  day: OpenDay;
  prev?: OpenDay;
  next?: OpenDay;
  onBack: () => void;
  onGo: (n: number) => void;
  onSaved: (n: number, reply: string) => void;
}) {
  const [text, setText] = useState(day.reply);
  const [status, setStatus] = useState<SaveStatus>("idle");

  const parts = day.prompt.split(/(_{2,})/);

  async function save() {
    setStatus("saving");
    try {
      const res = await fetch("/api/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day: day.day, body: text }),
      });
      if (!res.ok) throw new Error(String(res.status));
      onSaved(day.day, text.trim());
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="page">
      <button className="btn btn-quiet back" onClick={onBack}>
        Back to all days
      </button>

      <article className="sheet">
        <Sprig className="sprig sprig-corner" />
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

        <SpotifyPlayer url={day.spotifyUrl} />

        <section className="reply" aria-labelledby="reply-label">
          <label id="reply-label" htmlFor="reply-box">
            Write back
          </label>
          <textarea
            id="reply-box"
            value={text}
            maxLength={1500}
            rows={5}
            onChange={(e) => {
              setText(e.target.value);
              setStatus("idle");
            }}
            placeholder="Anything you want to say back…"
          />
          <div className="reply-actions">
            <button className="btn" onClick={save} disabled={status === "saving"}>
              {status === "saving" ? "Saving…" : "Save reply"}
            </button>
            <span className="status" role="status">
              {status === "saved" && "Saved."}
              {status === "error" && "Could not save. Try again."}
            </span>
          </div>
        </section>
      </article>

      <nav className="pager" aria-label="Other days">
        <button className="btn btn-quiet" disabled={!prev} onClick={() => prev && onGo(prev.day)}>
          Previous day
        </button>
        <button className="btn btn-quiet" disabled={!next} onClick={() => next && onGo(next.day)}>
          Next day
        </button>
      </nav>
    </main>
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

export default function App() {
  const [data, setData] = useState<DaysResponse | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/days", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      setData((await res.json()) as DaysResponse);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    load();
    // Re-check when he comes back to the tab, so a new day appears at midnight.
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [load]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selected]);

  const saveReply = useCallback((n: number, reply: string) => {
    setData((current) =>
      current
        ? {
            ...current,
            days: current.days.map((d) => (d.day === n && isOpen(d) ? { ...d, reply } : d)),
          }
        : current
    );
  }, []);

  if (failed && !data) {
    return (
      <main className="page">
        <p className="message">
          The notes could not load. Check your connection and refresh the page.
        </p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="page">
        <p className="message">Opening…</p>
      </main>
    );
  }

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
        onGo={setSelected}
        onSaved={saveReply}
      />
    );
  }

  const firstDate = data.days[0]?.date;
  const notStarted = openDays.length === 0 && firstDate;

  return (
    <main className="page">
      <header className="masthead">
        <Sprig className="sprig sprig-left" />
        <div className="masthead-text">
          <h1>{CONFIG.title}</h1>
          <p className="subtitle">{CONFIG.subtitle}</p>
          <p className="intro">{CONFIG.intro}</p>
        </div>
        <Sprig className="sprig sprig-right" flip />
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
                className={`cell open${isToday ? " today" : ""}`}
                onClick={() => setSelected(d.day)}
                aria-label={`Day ${d.day}, ${label}${isToday ? ", today" : ""}`}
              >
                <span className="num">{d.day}</span>
                <span className="when">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
