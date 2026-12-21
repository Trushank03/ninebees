import { useEffect, useRef } from "react";

// Warm drifting bokeh lights + tiny fireflies — the garden's string lights, alive.
export default function Bokeh({
  count = 38,
  className = "",
  intensity = 1,
}: {
  count?: number;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["255,217,142", "243,183,59", "255,236,200", "143,176,234", "255,190,120"];
    const mk = (fresh = false) => ({
      x: Math.random() * (w || 1200),
      y: fresh ? (h || 800) + 40 : Math.random() * (h || 800),
      r: 2 + Math.random() * (Math.random() > 0.8 ? 38 : 10),
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.05 + Math.random() * 0.28),
      a: 0.12 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2,
      sp: 0.4 + Math.random() * 1.2,
      c: palette[Math.floor(Math.random() * palette.length)],
    });
    const ps = Array.from({ length: count }, () => mk());

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);

    let t = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        if (!reduce) {
          p.x += p.vx + Math.sin(t * p.sp + p.ph) * 0.12;
          p.y += p.vy;
        }
        if (p.y < -60) Object.assign(p, mk(true));
        const tw = 0.55 + 0.45 * Math.sin(t * p.sp * 2 + p.ph);
        const al = p.a * tw * intensity;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        g.addColorStop(0, `rgba(${p.c},${al})`);
        g.addColorStop(0.35, `rgba(${p.c},${al * 0.45})`);
        g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [count, intensity]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
