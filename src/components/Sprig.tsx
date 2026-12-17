function Blossom({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy={-r * 0.9}
          rx={r * 0.55}
          ry={r}
          fill="var(--rose)"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r={r * 0.32} fill="var(--wine)" opacity="0.85" />
    </g>
  );
}

export default function Sprig({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 200"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M60 196 C56 150 72 112 60 64 C54 42 58 22 64 8"
        fill="none"
        stroke="var(--sage-deep)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M59 160 C38 156 24 140 20 120 C42 122 57 136 59 160Z" fill="var(--sage)" />
      <path d="M62 132 C84 128 98 112 102 92 C80 94 64 108 62 132Z" fill="var(--sage)" />
      <path d="M60 96 C42 92 32 80 29 64 C46 66 58 78 60 96Z" fill="var(--sage)" opacity="0.8" />
      <Blossom x={64} y={30} r={12} />
      <Blossom x={100} y={86} r={7} />
      <Blossom x={22} y={114} r={7} />
    </svg>
  );
}
