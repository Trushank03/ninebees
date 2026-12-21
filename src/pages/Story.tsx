import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Btn, Heading, HexDot, PageHero, ParallaxImg, Reveal, ScrollWords, SplitWords, silk } from "../components/ui";
import { Bee } from "../components/Logo";
import { img } from "../data/media";
import { Reviews } from "./HomeSections";

// the nine cells — same 3·3·2·1 arrangement as the logo
const cells = [
  { r: 0, x: 0, t: "Dum Biryani", d: "Sealed and slow-cooked — veg, paneer, chicken, mutton, even Kolkata-style with egg.", i: img.biryaniHandi, c: "biryani" },
  { r: 0, x: 1, t: "Matka Biryani", d: "Layered in a clay pot, cracked open at the table. The steam is half the show.", i: img.biryaniMatka, c: "matka-biryani" },
  { r: 0, x: 2, t: "Momos", d: "Pillowy, steaming and served with a fiery red chutney. Try the momo & soup combo.", i: img.momos, c: "sides" },
  { r: 1, x: 0.5, t: "Tandoor", d: "Hajari, pahari, malai, tangdi — kebabs that arrive smoking and leave nothing behind.", i: img.kebabFlame, c: "starters-tandoor" },
  { r: 1, x: 1.5, t: "Hakka Noodles", d: "Wok-tossed over a roaring flame: Singapore, Malaysian, burnt garlic, triple schezwan.", i: img.hakka, c: "noodles" },
  { r: 1, x: 2.5, t: "Schezwan Wok", d: "Chicken lollipops, crispy chilli, hot garlic — the fiery heart of the Chinese kitchen.", i: img.chilliChicken, c: "starters-chinese" },
  { r: 2, x: 1, t: "Thai Curries", d: "Green and red, silky with coconut, perfect with steamed rice.", i: img.manchurian, c: "oriental" },
  { r: 2, x: 2, t: "Thali", d: "A full plate for the hungry — veg, egg, chicken, fish, and the Kolkata special.", i: img.thali, c: "thali" },
  { r: 3, x: 1.5, t: "Boba", d: "Chilled, chewy and a guest favourite — the sweet full-stop to a spicy meal.", i: img.boba, c: "beverages" },
];

function TheNine() {
  const [a, setA] = useState(1);
  const cur = cells[a];
  return (
    <section className="relative overflow-hidden bg-night px-6 py-28 md:px-12 md:py-44">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(27,74,160,0.4),transparent_60%)]" />
      <div className="honeycomb-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <Heading eyebrow="Why nine?" title="Nine cells. Nine reasons to come back." italic={["Nine"]} sub="Our logo is a honeycomb of nine hexagons. Tap each cell to see what lives inside." />
        <div className="mt-20 grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          <div className="flex justify-center">
            <div
              className="relative"
              style={{ ["--w" as string]: "clamp(78px, 22vw, 136px)", width: "calc(var(--w) * 3.5)", height: "calc(var(--w) * 3.76)" }}
            >
              {cells.map((c, i) => (
                <motion.button
                  key={c.t}
                  onMouseEnter={() => setA(i)}
                  onClick={() => setA(i)}
                  initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.09, ease: silk }}
                  className="absolute"
                  style={{
                    left: `calc(var(--w) * ${c.x})`,
                    top: `calc(var(--w) * 1.1547 * 0.75 * ${c.r})`,
                    width: "var(--w)",
                    height: "calc(var(--w) * 1.1547)",
                    filter: a === i ? "drop-shadow(0 0 16px rgba(255,217,142,0.9))" : "none",
                    zIndex: a === i ? 5 : 1,
                  }}
                  aria-label={c.t}
                  data-cursor={c.t}
                >
                  <span className="hex-v absolute inset-[1.5px] block overflow-hidden bg-glow">
                    <span className="hex-v absolute inset-[2px] block overflow-hidden bg-navy">
                      <img src={c.i} alt="" className={`h-full w-full object-cover transition-all duration-700 ${a === i ? "scale-110 opacity-100" : "scale-100 opacity-45 grayscale-[0.4]"}`} />
                      <span className="absolute inset-0 flex items-end justify-center pb-[18%] font-display text-xl font-light text-cream/90">0{i + 1}</span>
                    </span>
                  </span>
                </motion.button>
              ))}
              <div className="float-y pointer-events-none absolute -right-2 -top-8 w-14 md:-right-10 md:w-20"><Bee color="#ffd98e" body="#f3b73b" /></div>
            </div>
          </div>

          <div className="min-h-[22rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={a}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.6, ease: silk }}
              >
                <div className="eyebrow mb-6 text-honey">Cell 0{a + 1} / 09</div>
                <h3 className="font-display text-6xl font-light italic leading-none text-glow md:text-8xl">{cur.t}</h3>
                <p className="mt-8 max-w-md text-xl leading-relaxed text-cream/75">{cur.d}</p>
                <div className="mt-10 overflow-hidden rounded-3xl">
                  <img src={cur.i} alt={cur.t} className="h-56 w-full object-cover md:h-72" />
                </div>
                <Link to={`/menu?c=${cur.c}`} className="eyebrow mt-8 inline-flex items-center gap-4 text-glow">
                  See it on the menu <span className="h-px w-12 bg-glow" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  { n: "01", t: "Cooked fresh", d: "Every dish is made to order. It might take a few minutes longer — and that's exactly why it tastes the way it does." },
  { n: "02", t: "Warmly served", d: "Guests keep mentioning the polite, friendly staff and the quick, smooth service. We take that as the highest praise." },
  { n: "03", t: "Four cuisines", d: "Chinese, Indian, Thai and biryani under one roof — so a table of different cravings never has to compromise." },
  { n: "04", t: "A calm corner", d: "Warm lights, wooden tables, an unhurried garden. The ambience is chill, so you can actually enjoy your meal." },
];

export default function Story() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="The Hive"
        italic={["Hive"]}
        sub="A hive works because every cell fits and every bee shows up. Our kitchen runs the same way."
        image={img.honeycomb}
      />

      <section className="relative overflow-hidden bg-night px-6 py-32 md:px-12 md:py-48">
        <div className="honeycomb-bg absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Reveal><div className="eyebrow mb-10 flex items-center gap-4 text-honey"><HexDot className="h-2.5 w-2.5 bg-honey" /> Who we are</div></Reveal>
            <ScrollWords
              className="font-display text-4xl font-light leading-[1.15] text-cream md:text-6xl"
              text="Nine Bees & Co. is a neighbourhood restaurant in Dombivli East, tucked inside Shanti Garden off Lodha Casa Rio Gold Road. We cook Chinese, Indian, Thai and biryani — for quiet dinners, loud birthdays, and everything in between."
            />
          </div>
          <Reveal delay={0.2}>
            <div className="relative mx-auto max-w-sm">
              <ParallaxImg src={img.gardenLightsSm} className="aspect-[3/4] rounded-t-full" speed={8} />
              <div className="float-y absolute -left-8 bottom-12 w-20"><Bee color="#ffd98e" body="#f3b73b" /></div>
            </div>
          </Reveal>
        </div>
      </section>

      <TheNine />

      <section className="relative overflow-hidden bg-cream px-6 py-28 text-ink md:px-12 md:py-40">
        <div className="honeycomb-bg-ink absolute inset-0" />
        <div className="relative mx-auto max-w-7xl">
          <Heading dark eyebrow="What we believe" title="Four small promises, kept every day." italic={["promises,"]} />
          <div className="mt-20 grid gap-x-14 gap-y-16 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={(i % 2) * 0.12}>
                <div className="border-t border-ink/20 pt-8">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-7xl font-light text-sign/80">{p.n}</span>
                    <h3 className="font-display text-4xl font-light md:text-5xl">{p.t}</h3>
                  </div>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[80vh] items-center overflow-hidden">
        <ParallaxImg src={img.nightGarden} className="absolute inset-0" speed={14} />
        <div className="absolute inset-0 bg-night/65" />
        <div className="relative mx-auto max-w-5xl px-6 py-32 text-center">
          <h2 className="font-display text-5xl font-light leading-[1.05] text-cream md:text-8xl">
            <SplitWords text="Fresh takes a little time. We think it's worth the wait." italic={["worth"]} />
          </h2>
          <Reveal delay={0.3}><div className="mt-12 flex flex-wrap justify-center gap-4"><Btn to="/menu">See the menu</Btn><Btn to="/reserve" variant="ghost">Reserve a table</Btn></div></Reveal>
        </div>
      </section>

      <Reviews />
    </>
  );
}
