import type { CSSProperties } from "react";

// A small seeded random generator, so the fireflies sit in the same places on every load.
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COUNT = 18;
const rand = mulberry32(2027);
const range = (min: number, max: number) => min + rand() * (max - min);

// Each firefly slowly wanders on its own path and glows on its own schedule.
const FLIES = Array.from({ length: COUNT }, (_, id) => ({
  id,
  style: {
    left: `${range(3, 97).toFixed(1)}%`,
    top: `${range(6, 94).toFixed(1)}%`,
    "--size": `${range(3, 5.5).toFixed(1)}px`,
    "--dx": `${range(-90, 90).toFixed(0)}px`,
    "--dy": `${range(-70, 70).toFixed(0)}px`,
    "--wander": `${range(16, 30).toFixed(1)}s`,
    "--wander-delay": `-${range(0, 20).toFixed(1)}s`,
    "--blink": `${range(5, 11).toFixed(1)}s`,
    "--blink-delay": `-${range(0, 11).toFixed(1)}s`,
  } as CSSProperties,
}));

export default function Fireflies() {
  return (
    <div className="fireflies" aria-hidden="true">
      {FLIES.map((fly) => (
        <span className="fly" key={fly.id} style={fly.style}>
          <i />
        </span>
      ))}
    </div>
  );
}