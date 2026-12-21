import { useEffect } from "react";
import { motion } from "motion/react";
import { hexCells, Bee } from "./Logo";

const R = 17;
const hexPoly = (cx: number, cy: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + R * 0.88 * Math.cos(a)).toFixed(1)},${(cy + R * 0.88 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// Nine hexagons light up one by one like honey filling a comb.
export default function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-night"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(27,74,160,0.35),transparent_60%)]" />
      <div className="relative w-56">
        <svg viewBox="0 0 150 150" className="w-full" fill="none">
          {hexCells.map((h, i) => (
            <motion.polygon
              key={i}
              points={hexPoly(h.cx, h.cy)}
              stroke="#ffd98e"
              strokeWidth="2.4"
              strokeLinejoin="round"
              initial={{ fill: "rgba(243,183,59,0)", opacity: 0.25 }}
              animate={{ fill: "rgba(243,183,59,0.95)", opacity: 1 }}
              transition={{ delay: 0.25 + i * 0.2, duration: 0.6 }}
              style={{ filter: "drop-shadow(0 0 6px rgba(255,217,142,.8))" }}
            />
          ))}
        </svg>
        <motion.div
          className="absolute -right-12 top-0 w-24"
          initial={{ x: -260, y: 80, opacity: 0, rotate: -12 }}
          animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Bee color="#ffd98e" body="#f3b73b" />
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="relative mt-10 text-center"
      >
        <div className="font-brand text-3xl font-bold tracking-tight text-cream">Nine Bees &amp; Co.</div>
        <div className="eyebrow mt-3 text-glow/70">Lighting the hive…</div>
      </motion.div>
    </motion.div>
  );
}
