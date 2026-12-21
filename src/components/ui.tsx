import { useEffect, useRef, useState } from "react";
import type { ReactNode, MouseEvent } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from "motion/react";

export const silk = [0.22, 1, 0.36, 1] as const;

// Entrance timing: wait for the honeycomb preloader on first visit, be quick afterwards
export const introBase = () => (sessionStorage.getItem("nb-intro") ? 0.8 : 3.1);

/* ───────── Reveal: fade + rise when scrolled into view ───────── */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: silk }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── SplitWords: masked word-by-word headline reveal ───────── */
export function SplitWords({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  italic = [],
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  italic?: string[];
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className={`inline-block ${italic.some((x) => x.replace(/[.,]/g, "") === w.replace(/[.,]/g, "")) ? "italic text-glow-warm" : ""}`}
            initial={{ y: "115%", rotate: 4 }}
            animate={show ? { y: "0%", rotate: 0 } : {}}
            transition={{ duration: 1.2, delay: delay + i * stagger, ease: silk }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ───────── Scroll-linked word highlight paragraph ───────── */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <ScrollWord key={i} progress={scrollYProgress} range={[start, end]} word={w} />;
      })}
    </p>
  );
}
function ScrollWord({
  progress,
  range,
  word,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  word: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset} className="inline-block">
      {children}
    </motion.div>
  );
}

/* ───────── Button / link ───────── */
interface BtnProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "honey" | "ghost" | "dark" | "ghost-dark";
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
  disabled?: boolean;
}
export function Btn({
  children,
  to,
  href,
  onClick,
  variant = "honey",
  className = "",
  type = "button",
  external,
  disabled,
}: BtnProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 font-sans text-[0.72rem] font-medium uppercase tracking-[0.28em] transition-all duration-500";
  const styles = {
    honey:
      "bg-honey text-night shadow-[0_0_40px_-6px_rgba(243,183,59,0.7)] hover:shadow-[0_0_60px_0_rgba(255,217,142,0.8)]",
    ghost: "border border-glow/40 text-cream hover:border-glow hover:bg-glow/10",
    dark: "bg-ink text-cream hover:bg-sign",
    "ghost-dark": "border border-ink/40 text-ink hover:bg-ink hover:text-cream",
  }[variant];
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      {variant === "honey" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      )}
    </>
  );
  const cls = `${base} ${styles} ${disabled ? "pointer-events-none opacity-40" : ""} ${className}`;
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href)
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {inner}
    </button>
  );
}

/* ───────── Marquee ───────── */
export function Marquee({
  items,
  className = "",
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-8">{t}</span>
          <HexDot />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
export function HexDot({ className = "h-3 w-3 bg-honey" }: { className?: string }) {
  return <span className={`hex-v inline-block ${className}`} />;
}

/* ───────── Counter ───────── */
export function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: silk, onUpdate: (n) => setV(n) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ───────── Parallax image ───────── */
export function ParallaxImg({
  src,
  alt = "",
  className = "",
  speed = 12,
  imgClass = "",
}: {
  src: string;
  alt?: string;
  className?: string;
  speed?: number;
  imgClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale: 1 + (speed * 2.2) / 100 }}
        className={`absolute inset-0 h-full w-full object-cover ${imgClass}`}
      />
    </div>
  );
}

/* ───────── Image that unveils with a clip-path ───────── */
export function Unveil({
  src,
  alt = "",
  className = "",
  delay = 0,
}: {
  src: string;
  alt?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.5, delay, ease: silk }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        initial={{ scale: 1.35 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay, ease: silk }}
      />
    </motion.div>
  );
}

/* ───────── Section heading ───────── */
export function Heading({
  eyebrow,
  title,
  italic,
  sub,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  italic?: string[];
  sub?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} ${dark ? "[--accent:#1b4aa0]" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <div
          className={`eyebrow mb-6 flex items-center gap-4 ${align === "center" ? "justify-center" : ""} ${
            dark ? "text-sign" : "text-honey"
          }`}
        >
          <HexDot className={`h-2.5 w-2.5 ${dark ? "bg-sign" : "bg-honey"}`} />
          {eyebrow}
        </div>
      </Reveal>
      <h2
        className={`font-display text-5xl font-light leading-[1.02] md:text-7xl ${
          dark ? "text-ink" : "text-cream"
        }`}
      >
        <SplitWords text={title} italic={italic} />
      </h2>
      {sub && (
        <Reveal delay={0.25}>
          <p className={`mt-7 max-w-xl text-lg leading-relaxed ${dark ? "text-ink/70" : "text-cream/65"} ${align === "center" ? "mx-auto" : ""}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ───────── Page hero used by inner pages ───────── */
export function PageHero({
  eyebrow,
  title,
  italic,
  sub,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string[];
  sub?: string;
  image: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [base] = useState(introBase);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section ref={ref} className="relative flex min-h-[78vh] items-end overflow-hidden pb-20 pt-40 md:min-h-[88vh]">
      <motion.img
        src={image}
        alt=""
        style={{ y }}
        className="kenburns absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night/80 via-night/45 to-night" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(255,217,142,0.18),transparent_60%)]" />
      <motion.div style={{ opacity: o }} className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <Reveal delay={base}>
          <div className="eyebrow mb-7 flex items-center gap-4 text-glow">
            <HexDot className="h-2.5 w-2.5 bg-honey" />
            {eyebrow}
          </div>
        </Reveal>
        <h1 className="font-display text-6xl font-light leading-[0.95] text-cream md:text-[9rem]">
          <SplitWords text={title} italic={italic} immediate delay={base + 0.1} stagger={0.1} />
        </h1>
        {sub && (
          <Reveal delay={base + 0.6}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">{sub}</p>
          </Reveal>
        )}
        {children && <Reveal delay={base + 0.8}><div className="mt-10">{children}</div></Reveal>}
      </motion.div>
    </section>
  );
}
