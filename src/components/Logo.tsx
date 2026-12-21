// Nine Bees & Co. — honeycomb "grape" of nine hexagons + the little bee.
// Redrawn as vector so it stays crisp and can glow / animate.

const R = 17; // hex radius
const W = Math.sqrt(3) * R;
const hexPath = (cx: number, cy: number) => {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + R * 0.88 * Math.cos(a)).toFixed(2)},${(cy + R * 0.88 * Math.sin(a)).toFixed(2)}`;
  });
  return `M${pts.join("L")}Z`;
};

// rows of hexes (x in hex-widths, row index) → 3 + 3 + 2 + 1 = 9
const rows: number[][] = [
  [0, 1, 2],
  [0.5, 1.5, 2.5],
  [1, 2],
  [1.5],
];

export const hexCells = rows.flatMap((xs, r) =>
  xs.map((x) => ({ cx: 26 + x * W, cy: 44 + r * R * 1.5 }))
);

export function Mark({
  className = "",
  animated = false,
  stroke = "currentColor",
}: {
  className?: string;
  animated?: boolean;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 150 150" className={className} fill="none" aria-hidden>
      {/* leaf splash */}
      <path
        d="M52 30 C 44 14, 38 8, 28 8 C 34 16, 36 24, 44 32 Z"
        fill={stroke}
        opacity="0.95"
      />
      <path d="M64 30 C 66 18, 72 10, 80 6 C 78 16, 74 24, 70 32 Z" fill={stroke} opacity="0.95" />
      {hexCells.map((h, i) => (
        <path
          key={i}
          d={hexPath(h.cx, h.cy)}
          stroke={stroke}
          strokeWidth="2.6"
          strokeLinejoin="round"
          style={
            animated
              ? {
                  strokeDasharray: 120,
                  strokeDashoffset: 120,
                  animation: `hexdraw 1s ${0.12 * i}s cubic-bezier(.22,1,.36,1) forwards`,
                }
              : undefined
          }
        />
      ))}
      {animated && (
        <style>{`@keyframes hexdraw { to { stroke-dashoffset: 0; } }`}</style>
      )}
    </svg>
  );
}

export function Bee({
  className = "",
  color = "currentColor",
  body = "none",
}: {
  className?: string;
  color?: string;
  body?: string;
}) {
  return (
    <svg viewBox="0 0 80 70" className={className} fill="none" aria-hidden>
      {/* wings */}
      <g className="wing" style={{ transformOrigin: "40px 30px" }}>
        <ellipse cx="34" cy="14" rx="12" ry="11" stroke={color} strokeWidth="2.6" fill={body === "none" ? "none" : "rgba(255,255,255,.35)"} transform="rotate(-18 34 14)" />
        <ellipse cx="54" cy="16" rx="11" ry="10" stroke={color} strokeWidth="2.6" fill={body === "none" ? "none" : "rgba(255,255,255,.25)"} transform="rotate(20 54 16)" />
      </g>
      {/* body */}
      <ellipse cx="38" cy="40" rx="26" ry="19" stroke={color} strokeWidth="2.8" fill={body} transform="rotate(10 38 40)" />
      {/* stripes */}
      <path d="M46 24 C 52 34, 52 46, 46 56" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M58 30 C 63 38, 62 46, 57 52" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      {/* stinger */}
      <path d="M64 46 L74 50" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      {/* face */}
      <circle cx="22" cy="36" r="1.9" fill={color} />
      <path d="M17 43 C 21 47, 27 47, 30 43" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* antenna */}
      <path d="M20 24 C 14 18, 12 12, 16 8" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28 22 C 26 14, 28 8, 33 5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  className = "",
  size = 56,
  withWord = true,
  animated = false,
}: {
  className?: string;
  size?: number;
  withWord?: boolean;
  animated?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative inline-block" style={{ width: size, height: size }}>
        <Mark className="absolute inset-0 h-full w-full" animated={animated} />
        <Bee
          className="absolute -right-[38%] top-[8%] w-[48%] text-glow"
          color="#ffd98e"
          body="#f3b73b"
        />
      </span>
      {withWord && (
        <span
          className="font-brand font-bold leading-[0.95] tracking-tight"
          style={{ fontSize: size * 0.42, marginLeft: size * 0.3 }}
        >
          Nine
          <br />
          Bees
          <span className="block text-[0.6em] font-semibold opacity-80">&amp; Co.</span>
        </span>
      )}
    </span>
  );
}
