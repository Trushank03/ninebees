import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Btn, Counter, Heading, HexDot, ParallaxImg, Reveal, SplitWords, Unveil, silk } from "../components/ui";
import Bokeh from "../components/Bokeh";
import { Bee } from "../components/Logo";
import { img, video } from "../data/media";
import { signatures } from "../data/menu";
import type { Signature } from "../data/menu";
import { useTray } from "../lib/tray";

const KindDot = ({ kind }: { kind: "veg" | "nonveg" }) => (
  <span
    className={`inline-flex h-4 w-4 items-center justify-center border ${kind === "veg" ? "border-emerald-400" : "border-red-400"}`}
    title={kind === "veg" ? "Vegetarian" : "Non-vegetarian"}
  >
    <span className={`h-2 w-2 rounded-full ${kind === "veg" ? "bg-emerald-400" : "bg-red-400"}`} />
  </span>
);

/* ───────────── Signature dishes: pinned horizontal scroll ───────────── */
export function HomeSignatures() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { add } = useTray();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    m();
    window.addEventListener("resize", m);
    const t = setTimeout(m, 1200);
    return () => {
      window.removeEventListener("resize", m);
      clearTimeout(t);
    };
  }, []);

  return (
    <section ref={ref} className="relative bg-navy" style={{ height: `${Math.max(260, 120 + dist / 7)}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="honeycomb-bg absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(27,74,160,0.5),transparent_55%)]" />
        <div className="relative mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-6 md:px-12">
          <div>
            <div className="eyebrow mb-4 flex items-center gap-4 text-honey"><HexDot className="h-2.5 w-2.5 bg-honey" /> From the pass</div>
            <h2 className="font-display text-4xl font-light leading-[1.02] text-cream md:text-6xl">
              The dishes people <span className="italic text-glow-warm">drive</span> back for.
            </h2>
          </div>
          <Link to="/menu" className="eyebrow hidden pb-3 text-glow md:block">Full menu →</Link>
        </div>

        <motion.div ref={track} style={{ x }} className="relative flex gap-6 pl-6 pr-[20vw] md:gap-10 md:pl-12">
          {signatures.map((s, i) => (
            <article key={s.id} className="group relative w-[74vw] shrink-0 md:w-[27vw]">
              <div className={`relative overflow-hidden ${i % 2 ? "rounded-t-[999px] rounded-b-3xl" : "rounded-3xl"} h-[38vh] md:h-[40vh]`}>
                <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                <span className="absolute left-5 top-5 font-display text-5xl font-light text-cream/90">0{i + 1}</span>
                <button
                  onClick={() => add(s.name, s.price)}
                  className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-honey text-2xl text-night shadow-[0_0_30px_rgba(243,183,59,0.8)] transition-transform hover:scale-110 hover:rotate-90"
                  aria-label={`Add ${s.name} to tray`}
                  data-cursor="Add"
                >
                  +
                </button>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3"><KindDot kind={s.kind} /><h3 className="font-display text-3xl font-light text-cream md:text-[2rem]">{s.name}</h3></div>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/60">{s.tagline}</p>
                </div>
                <div className="font-display text-3xl text-glow">₹{s.price}</div>
              </div>
            </article>
          ))}
          <div className="flex w-[40vw] shrink-0 items-center justify-center md:w-[22vw]">
            <Btn to="/menu">See everything →</Btn>
          </div>
        </motion.div>

        <div className="relative mx-auto mt-10 h-px w-[calc(100%-3rem)] max-w-7xl bg-cream/15 md:w-[calc(100%-6rem)]">
          <motion.div style={{ width: bar }} className="h-px bg-glow shadow-[0_0_12px_rgba(255,217,142,0.9)]" />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Mood picker ───────────── */
const moods = [
  { k: "spicy", l: "Fiery", e: "🌶️" },
  { k: "smoky", l: "Smoky", e: "🔥" },
  { k: "comfort", l: "Comforting", e: "🍲" },
  { k: "light", l: "Light", e: "🌿" },
  { k: "rich", l: "Indulgent", e: "✨" },
  { k: "crunch", l: "Crunchy", e: "🥢" },
];

export function MoodPicker() {
  const [mood, setMood] = useState("comfort");
  const [pick, setPick] = useState(0);
  const { add } = useTray();
  const matches = signatures.filter((s) => s.tags.includes(mood));
  const dish: Signature = matches[pick % matches.length] ?? signatures[0];

  return (
    <section className="relative overflow-hidden bg-cream px-6 py-28 text-ink md:px-12 md:py-40">
      <div className="honeycomb-bg-ink absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="[--accent:#1b4aa0]">
          <Heading dark eyebrow="Can't decide?" title="Tell the bees what you're craving." italic={["craving"]} sub="Pick a mood — we'll pull a dish from the hive that matches it." />
          <div className="mt-10 flex flex-wrap gap-3">
            {moods.map((m) => (
              <button
                key={m.k}
                onClick={() => {
                  setMood(m.k);
                  setPick(0);
                }}
                className={`rounded-full border px-6 py-3 text-sm transition-all duration-500 ${
                  mood === m.k ? "border-ink bg-ink text-cream shadow-lg" : "border-ink/25 hover:border-ink"
                }`}
              >
                <span className="mr-2">{m.e}</span>
                {m.l}
              </button>
            ))}
          </div>
          {matches.length > 1 && (
            <button onClick={() => setPick(pick + 1)} className="eyebrow mt-8 !text-[0.62rem] text-sign underline-offset-8 hover:underline">
              ↻ Show me another
            </button>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: silk }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full shadow-[0_40px_80px_-30px_rgba(11,22,48,0.6)]">
                <img src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-cream">
                  <div className="font-display text-4xl font-light leading-tight">{dish.name}</div>
                  <p className="mt-2 text-sm text-cream/75">{dish.tagline}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-3xl text-glow">₹{dish.price}</span>
                    <button
                      onClick={() => add(dish.name, dish.price)}
                      className="eyebrow rounded-full bg-honey px-6 py-3 !text-[0.6rem] text-night transition-transform hover:scale-105"
                    >
                      Add to tray
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="float-y absolute -right-6 top-10 w-16"><Bee color="#0b1630" body="#f3b73b" /></div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Fire video band ───────────── */
export function FireBand() {
  const ref = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.05, 1.15]);
  const tx = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative flex h-[110vh] items-center overflow-hidden bg-night">
      <motion.video
        ref={vid}
        style={{ scale }}
        src={video.wok}
        poster={img.wokFlame}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-night/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-transparent to-night" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(224,71,46,0.25),transparent_60%)] mix-blend-screen" />
      <motion.div style={{ x: tx }} className="outline-text pointer-events-none absolute bottom-10 left-0 whitespace-nowrap font-display text-[16vw] font-light italic leading-none opacity-70">
        wok hei · wok hei · wok hei
      </motion.div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <Reveal><div className="eyebrow mb-8 text-glow">The open flame</div></Reveal>
        <h2 className="font-display text-6xl font-light leading-[0.95] text-cream md:text-[9.5rem]">
          <SplitWords text="Cooked at the" /><br />
          <SplitWords text="speed of fire." italic={["fire."]} delay={0.2} />
        </h2>
        <Reveal delay={0.3}>
          <p className="mt-10 max-w-md text-lg leading-relaxed text-cream/75">
            Everything is made to order — which means it takes a little time, and tastes like it. Fresh, not fast.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Ambience strip ───────────── */
export function AmbienceStrip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -60]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-night px-6 py-32 md:px-12 md:py-48">
      <Bokeh count={18} intensity={0.6} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Heading eyebrow="The atmosphere" title="The garden, after dark." italic={["after"]} sub="Fairy lights overhead, wooden tables, the quiet hum of the kitchen. Come as a crowd or come alone — the ambience is chill, and no one will rush you." />
          <Reveal delay={0.3}><div className="mt-10"><Btn to="/gallery" variant="ghost">Wander the gallery</Btn></div></Reveal>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-5">
          <motion.div style={{ y: y1 }} className="col-span-1 mt-16"><Unveil src={img.nightGarden} className="aspect-[3/5] rounded-t-full" /></motion.div>
          <motion.div style={{ y: y2 }} className="col-span-1"><Unveil src={img.outdoorGlow} className="aspect-[3/5] rounded-3xl" delay={0.15} /></motion.div>
          <motion.div style={{ y: y3 }} className="col-span-1 mt-8"><Unveil src={img.dinnerParty} className="aspect-[3/5] rounded-b-full" delay={0.3} /></motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Stats ───────────── */
export function Stats() {
  const items = [
    { v: <Counter to={4.5} decimals={1} />, l: "Google rating" },
    { v: <Counter to={116} />, l: "Guest reviews" },
    { v: <Counter to={4} />, l: "Cuisines, one kitchen" },
    { v: <><span className="text-3xl md:text-5xl">₹</span><Counter to={200} />–400</>, l: "Per person" },
  ];
  const loves = ["Veg Biryani", "Prawn Matka Biryani", "Pasta", "Polite & friendly staff", "Quick service", "Good ambiance"];
  return (
    <section className="relative overflow-hidden bg-navy px-6 py-28 md:px-12 md:py-36">
      <div className="honeycomb-bg absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-y-14 md:grid-cols-4">
          {items.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="border-l border-glow/20 pl-6">
                <div className="font-display text-6xl font-light text-cream md:text-8xl">{s.v}</div>
                <div className="eyebrow mt-3 !text-[0.6rem] text-honey">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-24 flex flex-col gap-6 border-t border-glow/15 pt-10 md:flex-row md:items-center">
            <div className="eyebrow shrink-0 text-cream/50">Diners love</div>
            <div className="flex flex-wrap gap-3">
              {loves.map((l) => (
                <span key={l} className="flex items-center gap-2 rounded-full border border-glow/25 px-5 py-2.5 text-sm text-cream/85">
                  <HexDot className="h-2 w-2 bg-honey" />{l}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Reviews ───────────── */
const reviews = [
  {
    name: "Prachi Vaidya",
    meta: "Local Guide · 58 reviews",
    text: "This is a hidden gem for boba lovers and foodies alike! They have an amazing combo of momos and soup at just ₹59/-. Their boba drinks at just ₹99 are a steal, offering great flavors and refreshing…",
    reply: "Thank you so much. Please do visit again.",
  },
  {
    name: "Abhinaya Kokitkar",
    meta: "Local Guide · 35 reviews",
    text: "The food first of all is fresh and tastes just yum. It's authentic and tasty. It takes time to get ready but this means that it's completely fresh. The ambience is chill and you can enjoy your meals with peace.",
    reply: "Thank you so much for your delightful review. It's wonderful to hear that you found our cuisine authentic and tasty.",
  },
];

export function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % reviews.length), 9000);
    return () => clearInterval(t);
  }, []);
  const r = reviews[i];
  return (
    <section className="relative overflow-hidden bg-night px-6 py-32 md:px-12 md:py-44">
      <div className="absolute left-1/2 top-1/2 -z-0 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,217,142,0.1),transparent_65%)]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal><div className="eyebrow mb-10 text-honey">Kind words · Google reviews</div></Reveal>
        <div className="relative min-h-[26rem] md:min-h-[24rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.9, ease: silk }}
            >
              <div className="font-display text-8xl leading-none text-honey/60">“</div>
              <blockquote className="-mt-6 font-display text-3xl font-light italic leading-snug text-cream md:text-5xl">{r.text}</blockquote>
              <figcaption className="mt-10">
                <div className="text-glow">★★★★★</div>
                <div className="mt-2 font-display text-2xl text-cream">{r.name}</div>
                <div className="eyebrow mt-1 !text-[0.58rem] text-cream/50">{r.meta}</div>
                <p className="mx-auto mt-6 max-w-lg border-t border-glow/15 pt-5 text-sm italic text-cream/55">
                  <span className="not-italic text-honey">Reply from the owner:</span> {r.reply}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-3">
          {reviews.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className={`hex-v h-4 w-4 transition-all duration-500 ${k === i ? "scale-125 bg-honey" : "bg-cream/20 hover:bg-cream/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Events teaser ───────────── */
export function EventsTeaser() {
  return (
    <section className="relative overflow-hidden bg-night">
      <div className="grid min-h-[90vh] lg:grid-cols-2">
        <ParallaxImg src={img.dinnerParty} className="min-h-[60vh]" speed={10} />
        <div className="relative flex flex-col justify-center bg-sign px-8 py-24 md:px-20">
          <div className="honeycomb-bg absolute inset-0 opacity-80" />
          <div className="relative">
            <Reveal><div className="eyebrow mb-8 text-glow">Parties · Events · Catering</div></Reveal>
            <h2 className="font-display text-5xl font-light leading-[1.02] text-cream md:text-7xl">
              <SplitWords text="From small gatherings to grand occasions." italic={["grand"]} />
            </h2>
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-cream/80">
                Birthdays, kitty parties, office lunches or a wedding-sized feast — we've got the flavours covered, at our garden or at your venue.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Btn to="/events">Plan your event</Btn>
                <Btn to="/menu" variant="ghost">Browse the menu</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
