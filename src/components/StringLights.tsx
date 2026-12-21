import { useMemo } from "react";

// A swaying garland of warm bulbs — straight out of the garden.
export default function StringLights({ className = "", sag = 78, seg = 260 }: { className?: string; sag?: number; seg?: number }) {
  const { path, bulbs } = useMemo(() => {
    const y0 = 8;
    const segments = Math.ceil(1600 / seg) + 1;
    let d = `M -40 ${y0}`;
    const bulbs: { x: number; y: number; i: number }[] = [];
    let n = 0;
    for (let s = 0; s < segments; s++) {
      const x0 = -40 + s * seg;
      const p1x = x0 + seg / 2;
      const p1y = y0 + sag * 2;
      const x2 = x0 + seg;
      d += ` Q ${p1x} ${p1y} ${x2} ${y0}`;
      [0.18, 0.5, 0.82].forEach((t) => {
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * p1x + t ** 2 * x2;
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * p1y + t ** 2 * y0;
        bulbs.push({ x, y, i: n++ });
      });
    }
    return { path: d, bulbs };
  }, [sag, seg]);

  return (
    <svg
      viewBox="0 0 1600 200"
      preserveAspectRatio="xMidYMin slice"
      className={`pointer-events-none ${className}`}
      aria-hidden
    >
      <defs>
        <radialGradient id="bulbGlow">
          <stop offset="0%" stopColor="#fff1c9" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#ffd98e" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffb84d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={path} stroke="#0a0f1e" strokeWidth="2" fill="none" opacity="0.9" />
      {bulbs.map((b) => (
        <g key={b.i} className="flicker" style={{ animationDelay: `${(b.i % 7) * 0.45}s`, animationDuration: `${3 + (b.i % 5) * 0.7}s` }}>
          <line x1={b.x} y1={b.y} x2={b.x} y2={b.y + 9} stroke="#0a0f1e" strokeWidth="2" />
          <circle cx={b.x} cy={b.y + 20} r="46" fill="url(#bulbGlow)" />
          <ellipse cx={b.x} cy={b.y + 19} rx="5" ry="7" fill="#fff6dc" />
        </g>
      ))}
    </svg>
  );
}
