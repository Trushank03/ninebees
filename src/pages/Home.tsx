import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import Bokeh from "../components/Bokeh";
import StringLights from "../components/StringLights";
import { Mark, Bee } from "../components/Logo";
import { Btn, HexDot, Marquee, Reveal, ScrollWords, SplitWords, Heading, Unveil, introBase, silk } from "../components/ui";
import { img } from "../data/media";
import { HomeSignatures, MoodPicker, FireBand, AmbienceStrip, Stats, Reviews, EventsTeaser } from "./HomeSections";

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [b] = useState(introBase);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const o = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={img.gardenLights} alt="Nine Bees & Co. garden glowing with string lights at night" className="kenburns h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-navy/35 to-night" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_20%,rgba(5,12,29,0.75)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(27,74,160,0.45),transparent_60%)]" />
      <Bokeh count={44} />
      <StringLights className="absolute inset-x-0 top-0 h-[26vh] w-full origin-top" />

      <motion.div style={{ y: textY, opacity: o }} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: b, duration: 1.4, ease: silk }}
          className="relative mb-8 w-20 text-glow md:w-24"
        >
          <Mark animated className="w-full drop-shadow-[0_0_18px_rgba(255,217,142,0.6)]" />
          <Bee className="absolute -right-8 -top-1 w-10" color="#ffd98e" body="#f3b73b" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: b + 0.2, duration: 1.2, ease: silk }}
          className="eyebrow mb-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-glow"
        >
          <span>Chinese</span><HexDot className="h-2 w-2 bg-honey" />
          <span>Indian</span><HexDot className="h-2 w-2 bg-honey" />
          <span>Thai</span><HexDot className="h-2 w-2 bg-honey" />
          <span>Biryani</span>
        </motion.div>
        <h1 className="glow-shadow font-display text-[3.6rem] font-light leading-[0.92] tracking-tight text-cream sm:text-8xl md:text-[10.5rem]">
          <SplitWords text="Unforgettable" immediate delay={b + 0.3} stagger={0.1} />
          <br />
          <SplitWords text="flavourful experiences." immediate delay={b + 0.6} stagger={0.12} italic={["flavourful"]} />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: b + 1.3, duration: 1.2, ease: silk }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Btn to="/menu">Explore the menu</Btn>
          <Btn to="/reserve" variant="ghost">Reserve a table</Btn>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: b + 1.7, duration: 1.2 }}
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-6 pb-8 md:px-12"
      >
        <div className="hidden md:block">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-light text-cream">4.5</span>
            <span className="text-glow">★★★★★</span>
          </div>
          <div className="eyebrow mt-1 !text-[0.58rem] text-cream/55">116 Google reviews · ₹200–400 per person</div>
        </div>
        <div className="mx-auto flex flex-col items-center gap-3 md:mx-0">
          <span className="eyebrow !text-[0.58rem] text-cream/60">Scroll</span>
          <span className="relative h-14 w-px overflow-hidden bg-cream/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-6 bg-glow"
              animate={{ y: [-24, 56] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </span>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <span className="relative flex h-2.5 w-2.5 text-honey">
            <span className="pulse-ring absolute inset-0" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-honey" />
          </span>
          <span className="eyebrow !text-[0.58rem] text-cream/70">Open · Kitchen closes 11:30 PM</span>
        </div>
      </motion.div>
    </section>
  );
}

function Intro() {
  return (
    <section className="relative overflow-hidden bg-night px-6 py-32 md:px-12 md:py-48">
      <div className="honeycomb-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal>
            <div className="eyebrow mb-10 flex items-center gap-4 text-honey">
              <HexDot className="h-2.5 w-2.5 bg-honey" /> Welcome to the hive
            </div>
          </Reveal>
          <ScrollWords
            className="font-display text-4xl font-light leading-[1.15] text-cream md:text-[4.2rem]"
            text="A little garden hideaway in Dombivli where the lights hang low, the woks run hot and every plate is cooked fresh — biryani sealed in clay, momos steaming, kebabs kissed by the tandoor."
          />
          <Reveal delay={0.2}>
            <div className="mt-12 flex items-center gap-8">
              <Link to="/story" className="eyebrow group flex items-center gap-4 text-glow">
                Our story
                <span className="h-px w-16 bg-glow transition-all duration-500 group-hover:w-28" />
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="relative mx-auto hidden h-[34rem] w-full max-w-md lg:block">
          <Unveil src={img.honeycomb} className="absolute right-0 top-0 h-[22rem] w-[16rem] rounded-t-full" />
          <Unveil src={img.momosSteam} className="absolute bottom-0 left-0 h-[18rem] w-[14rem] hex" delay={0.3} />
          <div className="float-y absolute bottom-10 right-4 w-20"><Bee color="#ffd98e" body="#f3b73b" /></div>
        </div>
      </div>
    </section>
  );
}

const worlds = [
  { n: "01", t: "Chinese", d: "Wok hei noodles, fiery schezwan, crisp manchurian & lollipops.", i: img.wokFlame, c: "starters-chinese" },
  { n: "02", t: "Tandoor", d: "Smoky tikkas, pahadi & malai kebabs, the full-bird Tandoori.", i: img.kebabFlame, c: "starters-tandoor" },
  { n: "03", t: "Thai & Oriental", d: "Silky green and red coconut curries over steaming rice.", i: img.manchurian, c: "oriental" },
  { n: "04", t: "Biryani", d: "Dum and clay-pot matka biryanis — Hyderabad to Kolkata style.", i: img.biryaniMatka, c: "matka-biryani" },
];

function Worlds() {
  const [active, setActive] = useState(3);
  return (
    <section className="relative bg-night px-4 pb-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="Four kitchens, one hive" title="Wherever your craving lives, we cook it." italic={["craving"]} />
        <div className="mt-16 flex h-[110vh] flex-col gap-3 md:h-[80vh] md:flex-row">
          {worlds.map((w, i) => (
            <motion.div
              key={w.n}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              animate={{ flexGrow: active === i ? 3.2 : 1 }}
              transition={{ duration: 0.9, ease: silk }}
              className="group relative min-h-0 min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden rounded-[2rem]"
              data-cursor="Explore"
            >
              <img src={w.i} alt={w.t} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ${active === i ? "scale-105" : "scale-125"}`} />
              <div className={`absolute inset-0 transition-all duration-700 ${active === i ? "bg-gradient-to-t from-night/90 via-night/20 to-transparent" : "bg-night/60"}`} />
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                <span className="eyebrow text-glow">{w.n}</span>
                <div>
                  <h3 className={`font-display font-light leading-none text-cream transition-all duration-700 md:[writing-mode:horizontal-tb] ${active === i ? "text-5xl md:text-6xl" : "text-3xl md:text-4xl"}`}>
                    {w.t}
                  </h3>
                  <motion.div
                    animate={{ opacity: active === i ? 1 : 0, height: active === i ? "auto" : 0 }}
                    transition={{ duration: 0.6 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/75">{w.d}</p>
                    <Link to={`/menu?c=${w.c}`} className="eyebrow mt-5 inline-flex items-center gap-3 !text-[0.62rem] text-glow">
                      See dishes <span>→</span>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        className="relative z-10 border-y border-glow/15 bg-night py-7 font-display text-3xl font-light italic text-glow/80 md:text-5xl"
        items={["Dum Biryani", "Matka Biryani", "Steamed Momos", "Tandoori Kebabs", "Hakka Noodles", "Red Thai Curry", "Boba", "Schezwan", "Kolkata Style"]}
      />
      <Intro />
      <Worlds />
      <HomeSignatures />
      <MoodPicker />
      <FireBand />
      <AmbienceStrip />
      <Stats />
      <Reviews />
      <EventsTeaser />
    </>
  );
}
