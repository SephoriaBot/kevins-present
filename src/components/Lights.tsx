import type { CSSProperties } from "react";

const SWAGS = 8;
const BULBS_PER_SWAG = 5;

// A string of fairy lights draped across the top of the page.
// The wire and glow are pure CSS; this just places the bulbs along each swag.
export default function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      {Array.from({ length: SWAGS }, (_, s) => (
        <div className="swag" key={s}>
          {Array.from({ length: BULBS_PER_SWAG }, (_, b) => {
            const t = (b + 0.5) / BULBS_PER_SWAG;
            const sag = Math.sqrt(1 - Math.pow(2 * t - 1, 2));
            const index = s * BULBS_PER_SWAG + b;
            const style = {
              left: `${(t * 100).toFixed(2)}%`,
              "--sag": sag.toFixed(3),
              animationDelay: `-${((index * 0.37) % 3).toFixed(2)}s`,
            } as CSSProperties;
            return <i className="bulb" key={b} style={style} />;
          })}
        </div>
      ))}
    </div>
  );
}