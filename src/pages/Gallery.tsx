import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heading, HexDot, Marquee, PageHero, Reveal, silk } from "../components/ui";
import { Bee, Mark } from "../components/Logo";
import { reels } from "../data/reels";
import type { Reel } from "../data/reels";
import { img } from "../data/media";

/* ═════════════ REELS ═════════════ */

function ReelCard({ reel, index, onOpen }: { reel: Reel; index: number; onOpen: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const has = !!reel.src;
  const play = () => has && v.current?.play().catch(() => undefined);
  const stop = () => {
    if (!v.current) return;
    v.current.pause();
    v.current.currentTime = 0;
  };
  return (
    <motion.button
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 1, delay: (index % 4) * 0.1, ease: silk }}
      onMouseEnter={play}
      onMouseLeave={stop}
      onClick={has ? onOpen : undefined}
      data-cursor={has ? "Play" : ""}
      className={`group relative aspect-[9/16] w-[62vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-glow/15 bg-navy text-left sm:w-[300px] ${index % 2 ? "sm:mt-12" : ""}`}
    >
      {has ? (
        <>
          {reel.poster && <img src={reel.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          <video ref={v} src={reel.src} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-night/30" />
          <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-125">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#f6eedd"><path d="M7 4v16l14-8z" /></svg>
          </div>
        </>
      ) : (
        <>
          <div className="honeycomb-bg absolute inset-0 opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,217,142,0.22),transparent_60%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="relative w-20 text-glow"><Mark className="w-full opacity-70" /><Bee className="float-y absolute -right-6 -top-2 w-9" color="#ffd98e" body="#f3b73b" /></div>
            <div className="eyebrow !text-[0.58rem] text-honey">Reel coming soon</div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="eyebrow mb-2 !text-[0.55rem] text-glow">Reel 0{index + 1}</div>
        <div className="font-display text-2xl font-light leading-tight text-cream">{reel.title}</div>
      </div>
    </motion.button>
  );
}

function ReelViewer({ list, start, onClose }: { list: Reel[]; start: number; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(start);
  const [muted, setMuted] = useState(true);
  const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;

  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.scrollTo({ top: start * el.clientHeight });
  }, [start]);

  const goTo = useCallback((i: number) => {
    const el = box.current;
    if (!el) return;
    const n = Math.max(0, Math.min(list.length - 1, i));
    el.scrollTo({ top: n * el.clientHeight, behavior: "smooth" });
  }, [list.length]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") goTo(cur + 1);
      if (e.key === "ArrowUp") goTo(cur - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [cur, goTo, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] bg-night/95 backdrop-blur-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(27,74,160,0.35),transparent_60%)]" />
      <button onClick={onClose} className="eyebrow absolute right-5 top-5 z-20 rounded-full border border-glow/30 bg-night/60 px-5 py-3 !text-[0.6rem] text-cream hover:bg-glow/15" aria-label="Close reels">
        Close ✕
      </button>
      <button
        onClick={() => setMuted(!muted)}
        className="eyebrow absolute left-5 top-5 z-20 rounded-full border border-glow/30 bg-night/60 px-5 py-3 !text-[0.6rem] text-cream hover:bg-glow/15"
      >
        {muted ? "🔇 Sound off" : "🔊 Sound on"}
      </button>
      <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <button onClick={() => goTo(cur - 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-glow/30 text-cream hover:bg-glow/15" aria-label="Previous reel">↑</button>
        <button onClick={() => goTo(cur + 1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-glow/30 text-cream hover:bg-glow/15" aria-label="Next reel">↓</button>
      </div>

      <div
        ref={box}
        data-lenis-prevent
        onScroll={(e) => {
          const el = e.currentTarget;
          setCur(Math.round(el.scrollTop / el.clientHeight));
        }}
        className="no-scrollbar relative h-full snap-y snap-mandatory overflow-y-auto"
      >
        {list.map((r, i) => (
          <ReelSlide key={r.id} reel={r} active={i === cur} muted={muted} />
        ))}
      </div>
    </motion.div>
  );
}

function ReelSlide({ reel, active, muted }: { reel: Reel; active: boolean; muted: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (active) {
      el.currentTime = 0;
      el.play().then(() => setPaused(false)).catch(() => setPaused(true));
    } else el.pause();
  }, [active]);
  return (
    <div className="flex h-full w-full snap-start items-center justify-center py-4">
      <div className="relative aspect-[9/16] h-full max-h-[94vh] overflow-hidden rounded-[1.5rem] bg-black shadow-[0_0_120px_-20px_rgba(255,217,142,0.35)]" onClick={() => {
        const el = v.current;
        if (!el) return;
        if (el.paused) { el.play(); setPaused(false); } else { el.pause(); setPaused(true); }
      }}>
        <video
          ref={v}
          src={reel.src}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={(e) => setP(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/30" />
        {paused && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cream/20 backdrop-blur-md">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#f6eedd"><path d="M7 4v16l14-8z" /></svg>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
          <div className="mb-3 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-night ring-1 ring-glow/50"><Bee className="w-6" color="#ffd98e" body="#f3b73b" /></span>
            <span className="font-brand text-sm font-bold">Nine Bees &amp; Co.</span>
          </div>
          <div className="font-display text-3xl font-light leading-tight">{reel.title}</div>
          <p className="mt-1 text-sm text-cream/70">{reel.caption}</p>
        </div>
        <div className="absolute inset-x-0 top-0 h-[3px] bg-cream/20"><div className="h-full bg-honey" style={{ width: `${p * 100}%` }} /></div>
      </div>
    </div>
  );
}

function ReelRoom() {
  const [open, setOpen] = useState<number | null>(null);
  const playable = reels.filter((r) => r.src);
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  return (
    <section className="relative overflow-hidden bg-night py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(27,74,160,0.45),transparent_60%)]" />
      <div className="relative mx-auto mb-16 flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 md:px-12">
        <Heading eyebrow="Vertical stories" title="The reel room." italic={["reel"]} sub="Sizzles, steam and cheese-pulls — in motion. Hover to preview, tap to watch full-screen." />
        <Reveal delay={0.2}><div className="eyebrow hidden !text-[0.6rem] text-cream/50 md:block">Drag to explore →</div></Reveal>
      </div>
      <div
        ref={row}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          drag.current = { down: true, x: e.clientX, left: row.current!.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) d.moved = true;
          row.current!.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        data-lenis-prevent-wheel
        className="no-scrollbar relative flex snap-x gap-5 overflow-x-auto px-6 pb-16 md:gap-8 md:px-12"
      >
        {reels.map((r, i) => (
          <ReelCard
            key={r.id}
            reel={r}
            index={i}
            onOpen={() => setOpen(playable.findIndex((p) => p.id === r.id))}
          />
        ))}
      </div>
      <AnimatePresence>
        {open !== null && <ReelViewer list={playable} start={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ═════════════ PHOTOS ═════════════ */
type Cat = "Food" | "Ambience" | "Celebrations";
const photos: { src: string; title: string; cat: Cat; size: "tall" | "wide" | "sq" }[] = [
  { src: img.gardenLights, title: "Fairy-light garden", cat: "Ambience", size: "wide" },
  { src: img.biryaniMatka, title: "Matka biryani", cat: "Food", size: "tall" },
  { src: img.momos, title: "Steamed momos", cat: "Food", size: "sq" },
  { src: img.kebabFlame, title: "Tandoor flames", cat: "Food", size: "sq" },
  { src: img.dinnerParty, title: "Long table nights", cat: "Celebrations", size: "wide" },
  { src: img.wokFlame, title: "Wok hei", cat: "Food", size: "tall" },
  { src: img.nightGarden, title: "Evenings outdoors", cat: "Ambience", size: "sq" },
  { src: img.boba, title: "Boba, iced", cat: "Food", size: "sq" },
  { src: img.celebrate, title: "Cheers!", cat: "Celebrations", size: "tall" },
  { src: img.paneerSkewers, title: "Paneer tikka", cat: "Food", size: "sq" },
  { src: img.outdoorGlow, title: "Golden hour tables", cat: "Ambience", size: "wide" },
  { src: img.chilliChicken, title: "Chilli chicken", cat: "Food", size: "sq" },
  { src: img.dessertParty, title: "Sweet endings", cat: "Celebrations", size: "sq" },
  { src: img.thali, title: "Thali days", cat: "Food", size: "tall" },
  { src: img.biryaniHandi, title: "Handi biryani", cat: "Food", size: "sq" },
  { src: img.tableToast, title: "Table for the crowd", cat: "Celebrations", size: "wide" },
  { src: img.honeyGold, title: "The hive detail", cat: "Ambience", size: "sq" },
  { src: img.hakka, title: "Hakka noodles", cat: "Food", size: "sq" },
];

const spans = { tall: "row-span-2", wide: "col-span-2", sq: "" } as const;

function PhotoWall() {
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [lb, setLb] = useState<number | null>(null);
  const list = photos.filter((p) => cat === "All" || p.cat === cat);

  useEffect(() => {
    if (lb === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") setLb((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setLb((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lb, list.length]);

  return (
    <section className="relative overflow-hidden bg-cream px-4 py-28 text-ink md:px-12 md:py-40">
      <div className="honeycomb-bg-ink absolute inset-0" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading dark eyebrow="Stills" title="A feast for the eyes." italic={["eyes."]} />
          <div className="flex flex-wrap gap-2">
            {(["All", "Food", "Ambience", "Celebrations"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-all duration-500 ${cat === c ? "border-ink bg-ink text-cream" : "border-ink/25 hover:border-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-14 grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:auto-rows-[240px] md:grid-cols-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button
                layout
                key={p.src}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, ease: silk }}
                onClick={() => setLb(i)}
                data-cursor="View"
                className={`group relative overflow-hidden rounded-2xl ${spans[p.size]}`}
              >
                <img src={p.src} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="eyebrow !text-[0.55rem] text-glow">{p.cat}</div>
                  <div className="font-display text-2xl font-light text-cream">{p.title}</div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lb !== null && list[lb] && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-night/95 p-4 backdrop-blur-xl md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLb(null)}
          >
            <button className="eyebrow absolute right-5 top-5 rounded-full border border-glow/30 px-5 py-3 !text-[0.6rem] text-cream hover:bg-glow/15">Close ✕</button>
            <button onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + list.length) % list.length); }} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-glow/30 text-cream hover:bg-glow/15 md:left-8" aria-label="Previous">←</button>
            <button onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % list.length); }} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-glow/30 text-cream hover:bg-glow/15 md:right-8" aria-label="Next">→</button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={list[lb].src}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.5, ease: silk }}
                className="max-h-full max-w-5xl text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img src={list[lb].src} alt={list[lb].title} className="mx-auto max-h-[76vh] rounded-2xl object-contain shadow-[0_0_100px_-20px_rgba(255,217,142,0.4)]" />
                <figcaption className="mt-5 font-display text-3xl font-light text-cream">{list[lb].title}<span className="eyebrow ml-4 !text-[0.58rem] text-honey">{lb + 1} / {list.length}</span></figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Reels · Photos · Atmosphere"
        title="Moments"
        italic={["Moments"]}
        sub="A look inside the hive — the fire, the food, the faces and the glow of the garden after dark."
        image={img.kebabFlame}
      />
      <Marquee
        className="border-y border-glow/15 bg-night py-6 font-display text-3xl font-light italic text-glow/70 md:text-5xl"
        items={["Sizzle", "Steam", "Smoke", "Sparkle", "Share", "Savour"]}
      />
      <ReelRoom />
      <PhotoWall />
      <section className="bg-night px-6 py-28 text-center">
        <Reveal>
          <HexDot className="mx-auto mb-8 h-4 w-4 bg-honey" />
          <p className="mx-auto max-w-2xl font-display text-4xl font-light italic leading-snug text-cream md:text-6xl">
            Made a memory here? Tag us — we love seeing your table.
          </p>
        </Reveal>
      </section>
    </>
  );
}
