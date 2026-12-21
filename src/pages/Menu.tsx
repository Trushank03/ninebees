import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { PageHero, Reveal, HexDot, silk } from "../components/ui";
import { categories, formatPrice } from "../data/menu";
import type { Dish, Kind } from "../data/menu";
import { img } from "../data/media";
import { useTray } from "../lib/tray";

type Filter = "all" | Kind;

const KindMark = ({ kind }: { kind: Kind }) => (
  <span className={`inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center border ${kind === "veg" ? "border-emerald-700" : "border-red-700"}`}>
    <span className={`h-[7px] w-[7px] rounded-full ${kind === "veg" ? "bg-emerald-700" : "bg-red-700"}`} />
  </span>
);

function DishRow({ d }: { d: Dish }) {
  const { add } = useTray();
  const p = d.price;
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.7, ease: silk }}
      className="group flex items-center gap-3 py-[0.85rem] text-ink"
    >
      <KindMark kind={d.kind} />
      <span className="font-display text-[1.3rem] leading-tight transition-all duration-300 group-hover:translate-x-1 group-hover:italic md:text-[1.45rem]">
        {d.name}
        {d.note && <span className="ml-2 text-xs font-sans not-italic text-ink/50">{d.note}</span>}
      </span>
      <span className="leader" />
      {p === null ? (
        <span className="eyebrow !text-[0.6rem] text-ink/50">Ask</span>
      ) : Array.isArray(p) ? (
        <span className="flex gap-1.5">
          {(["H", "F"] as const).map((v, i) => (
            <button
              key={v}
              onClick={() => add(d.name, p[i], v === "H" ? "Half" : "Full")}
              className="rounded-full border border-ink/25 px-3 py-1 text-[0.72rem] font-medium tracking-wide transition-all hover:border-ink hover:bg-ink hover:text-cream"
              aria-label={`Add ${v === "H" ? "half" : "full"} ${d.name}`}
            >
              {v} ₹{p[i]}
            </button>
          ))}
        </span>
      ) : (
        <>
          <span className="font-display text-xl font-medium tabular-nums">{formatPrice(p)}</span>
          <button
            onClick={() => add(d.name, p)}
            aria-label={`Add ${d.name} to tray`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 text-lg leading-none transition-all duration-300 hover:rotate-90 hover:border-honey hover:bg-honey"
          >
            +
          </button>
        </>
      )}
    </motion.li>
  );
}

export default function MenuPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [active, setActive] = useState(categories[0].id);
  const [params] = useSearchParams();
  const { count, total, setOpen } = useTray();
  const chips = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return categories
      .map((c) => ({
        ...c,
        dishes: c.dishes.filter(
          (d) => (filter === "all" || d.kind === filter) && (!s || d.name.toLowerCase().includes(s) || c.title.toLowerCase().includes(s))
        ),
      }))
      .filter((c) => c.dishes.length);
  }, [filter, q]);

  const totalDishes = shown.reduce((s, c) => s + c.dishes.length, 0);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const l = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
    if (l) l.scrollTo(el, { offset: -150, duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  // deep link from home (?c=biryani)
  useEffect(() => {
    const c = params.get("c");
    if (!c) return;
    const t = setTimeout(() => go(c), 1500);
    return () => clearTimeout(t);
  }, [params]);

  // scroll-spy
  useEffect(() => {
    const els = shown.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [shown]);

  useEffect(() => {
    const el = chips.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && chips.current) chips.current.scrollTo({ left: el.offsetLeft - 60, behavior: "smooth" });
  }, [active]);

  return (
    <>
      <PageHero
        eyebrow="Chinese · Indian · Thai · Biryani"
        title="The Menu"
        italic={["Menu"]}
        sub="Fresh-cooked to order, from a ₹12 chapati to a clay-pot matka biryani. Tap + to build your tray and send it to our kitchen."
        image={img.biryaniMatka}
      />

      <section className="relative bg-cream text-ink">
        <div className="honeycomb-bg-ink pointer-events-none absolute inset-0" />
        {/* toolbar */}
        <div className="sticky top-[64px] z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:px-12">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex rounded-full border border-ink/20 p-1">
                {([["all", "All"], ["veg", "Veg"], ["nonveg", "Non-Veg"]] as const).map(([k, l]) => (
                  <button
                    key={k}
                    onClick={() => setFilter(k)}
                    className={`relative rounded-full px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors ${filter === k ? "text-cream" : "text-ink/60 hover:text-ink"}`}
                  >
                    {filter === k && <motion.span layoutId="filterPill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative flex items-center gap-2">
                      {k !== "all" && <span className={`h-2 w-2 rounded-full ${k === "veg" ? "bg-emerald-500" : "bg-red-500"}`} />}
                      {l}
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative min-w-[10rem] flex-1 md:max-w-xs">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search biryani, momos, paneer…"
                  className="w-full rounded-full border border-ink/20 bg-transparent py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
                />
              </div>
              <span className="eyebrow ml-auto hidden !text-[0.58rem] text-ink/50 md:block">{totalDishes} dishes</span>
            </div>
            <div ref={chips} className="no-scrollbar relative -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {shown.map((c) => (
                <button
                  key={c.id}
                  data-id={c.id}
                  onClick={() => go(c.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] transition-all duration-500 ${
                    active === c.id ? "bg-honey text-night shadow-[0_6px_20px_-6px_rgba(243,183,59,0.9)]" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* categories */}
        <div className="relative mx-auto max-w-7xl px-5 pb-40 pt-16 md:px-12">
          {shown.length === 0 && (
            <div className="py-32 text-center">
              <div className="font-display text-5xl font-light italic">Nothing in the hive matches “{q}”.</div>
              <button onClick={() => { setQ(""); setFilter("all"); }} className="eyebrow mt-8 text-sign underline underline-offset-8">Clear filters</button>
            </div>
          )}
          {shown.map((c) => {
            const idx = categories.findIndex((x) => x.id === c.id) + 1;
            const veg = c.dishes.filter((d) => d.kind === "veg");
            const non = c.dishes.filter((d) => d.kind === "nonveg");
            const both = veg.length > 0 && non.length > 0;
            return (
              <section key={c.id} id={c.id} className="grid scroll-mt-40 gap-8 border-b border-ink/10 py-16 lg:grid-cols-[0.75fr_1.7fr] lg:gap-16 lg:py-24">
                <div className="lg:sticky lg:top-56 lg:self-start">
                  <Reveal>
                    <div className="eyebrow mb-4 flex items-center gap-3 text-sign"><HexDot className="h-2 w-2 bg-honey" />{String(idx).padStart(2, "0")}</div>
                    <h2 className="font-display text-5xl font-light leading-[1] md:text-6xl">{c.title}</h2>
                    <p className="mt-3 font-display text-xl italic text-ink/60">{c.sub}</p>
                  </Reveal>
                  <Reveal delay={0.15} className="hidden lg:block">
                    <div className="mt-8 aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-t-full shadow-[0_30px_60px_-30px_rgba(11,22,48,0.5)]">
                      <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[2000ms] hover:scale-110" />
                    </div>
                  </Reveal>
                </div>
                <div>
                  {both ? (
                    <div className="grid gap-x-14 gap-y-8 xl:grid-cols-2">
                      <div>
                        <div className="eyebrow mb-1 flex items-center gap-2 border-b border-ink/15 pb-3 !text-[0.6rem] text-emerald-800"><KindMark kind="veg" /> Vegetarian</div>
                        <ul className="divide-y divide-ink/[0.07]">{veg.map((d) => <DishRow key={d.name} d={d} />)}</ul>
                      </div>
                      <div>
                        <div className="eyebrow mb-1 flex items-center gap-2 border-b border-ink/15 pb-3 !text-[0.6rem] text-red-800"><KindMark kind="nonveg" /> Non-Vegetarian</div>
                        <ul className="divide-y divide-ink/[0.07]">{non.map((d) => <DishRow key={d.name} d={d} />)}</ul>
                      </div>
                    </div>
                  ) : (
                    <ul className="divide-y divide-ink/[0.07]">{c.dishes.map((d) => <DishRow key={d.name} d={d} />)}</ul>
                  )}
                </div>
              </section>
            );
          })}
          <p className="mt-16 text-center text-sm text-ink/50">
            Prices in ₹ · Taxes extra · H = half, F = full · Menu and prices are subject to change.
          </p>
        </div>
      </section>

      {/* floating tray bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            onClick={() => setOpen(true)}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.6, ease: silk }}
            className="fixed bottom-6 left-1/2 z-[56] flex -translate-x-1/2 items-center gap-5 rounded-full bg-ink px-7 py-4 text-cream shadow-[0_20px_60px_-10px_rgba(11,22,48,0.8)] ring-1 ring-glow/40"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-honey text-sm font-semibold text-night">{count}</span>
            <span className="eyebrow !text-[0.65rem]">View tray</span>
            <span className="font-display text-xl text-glow">₹{total}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
