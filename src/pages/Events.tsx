import { useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Btn, Counter, Heading, HexDot, Marquee, PageHero, ParallaxImg, Reveal, SplitWords } from "../components/ui";
import StringLights from "../components/StringLights";
import { contact, img } from "../data/media";

const occasions = [
  { t: "Birthdays & kitty parties", d: "Long tables, balloons welcome, and a spread that keeps the whole group full and happy.", i: img.dessertParty },
  { t: "Family gatherings", d: "Biryani handis and thalis for every age and appetite — veg and non-veg, side by side.", i: img.celebrate },
  { t: "Office & corporate", d: "Combos, noodles and rice boxes that arrive hot, on time, and make Monday better.", i: img.hakka },
  { t: "Catering at your venue", d: "Grand occasions, handled. Tell us the headcount and the date — we bring the flavours.", i: img.biryaniHandi },
];

const steps = [
  { n: "01", t: "Tell us", d: "Share your date, headcount and the mood you're after." },
  { n: "02", t: "We craft", d: "We shape a menu across Chinese, Indian, Thai & biryani — tuned to your crowd." },
  { n: "03", t: "You celebrate", d: "Fresh from our kitchen — at the garden or at your door. You just enjoy." },
];

const styles = [
  { k: "casual", l: "Garden casual", d: "Starters, noodles / rice & a gravy", lo: 200, hi: 280 },
  { k: "feast", l: "Hearty feast", d: "Starters, tandoor, main course, breads, biryani", lo: 300, hi: 400 },
  { k: "grand", l: "Grand spread", d: "Live-style tandoor, matka biryani, Thai curries & desserts", lo: 420, hi: 560 },
];

const occ = ["Birthday", "Kitty party", "Family get-together", "Corporate", "Anniversary", "Wedding function", "Other"];

function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative mt-20">
      <div className="absolute left-0 right-0 top-6 hidden h-px bg-cream/15 md:block">
        <motion.div style={{ width: w }} className="h-px bg-glow shadow-[0_0_14px_rgba(255,217,142,1)]" />
      </div>
      <div className="grid gap-14 md:grid-cols-3 md:gap-10">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.15}>
            <div className="relative">
              <div className="hex-v relative z-10 mb-8 flex h-12 w-12 items-center justify-center bg-honey font-display text-xl text-night">{i + 1}</div>
              <h3 className="font-display text-4xl font-light text-cream">{s.t}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-cream/60">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Planner() {
  const [guests, setGuests] = useState(40);
  const [style, setStyle] = useState("feast");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [where, setWhere] = useState("At Nine Bees");
  const [occasion, setOccasion] = useState("Birthday");
  const [notes, setNotes] = useState("");
  const s = styles.find((x) => x.k === style)!;
  const lo = guests * s.lo;
  const hi = guests * s.hi;
  const fmt = (n: number) => "₹" + n.toLocaleString("en-IN");

  const msg = `Hello Nine Bees & Co.! I'd like to plan an event.\n\n• Name: ${name || "—"}\n• Occasion: ${occasion}\n• Date: ${date || "To be decided"}\n• Guests: ${guests}\n• Venue: ${where}\n• Style: ${s.l}\n• Indicative budget: ${fmt(lo)} – ${fmt(hi)}${notes ? `\n• Notes: ${notes}` : ""}\n\nPlease share menu options & availability.`;
  const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;

  const field = "w-full rounded-xl border border-glow/20 bg-night/40 px-4 py-3.5 text-cream placeholder:text-cream/35 focus:border-glow focus:outline-none [color-scheme:dark]";
  return (
    <section id="plan" className="relative overflow-hidden bg-navy px-6 py-28 md:px-12 md:py-40">
      <div className="honeycomb-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <Heading eyebrow="Event planner" title="Sketch your celebration." italic={["celebration."]} sub="Slide, pick, and see a rough budget in seconds — then send it straight to us on WhatsApp." />
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* left: estimator */}
          <Reveal>
            <div className="rounded-[2rem] border border-glow/15 bg-night/50 p-7 backdrop-blur-sm md:p-10">
              <div className="flex items-end justify-between">
                <label className="eyebrow text-honey" htmlFor="g">Guests</label>
                <div className="font-display text-7xl font-light leading-none text-cream">{guests}</div>
              </div>
              <input id="g" type="range" min={10} max={300} step={5} value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-6 w-full" />
              <div className="mt-2 flex justify-between text-xs text-cream/40"><span>10</span><span>300</span></div>

              <div className="eyebrow mb-4 mt-10 text-honey">Style of spread</div>
              <div className="grid gap-3">
                {styles.map((x) => (
                  <button
                    key={x.k}
                    onClick={() => setStyle(x.k)}
                    className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-500 ${style === x.k ? "border-glow bg-glow/10" : "border-glow/15 hover:border-glow/50"}`}
                  >
                    <div>
                      <div className="font-display text-2xl text-cream">{x.l}</div>
                      <div className="text-sm text-cream/55">{x.d}</div>
                    </div>
                    <div className="eyebrow shrink-0 !text-[0.6rem] text-glow">₹{x.lo}–{x.hi}<br />/ person</div>
                  </button>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-gradient-to-br from-sign/80 to-navy p-7 ring-1 ring-glow/20">
                <div className="eyebrow !text-[0.6rem] text-cream/60">Indicative budget</div>
                <div className="mt-2 font-display text-5xl font-light text-glow md:text-6xl">
                  {fmt(lo)} <span className="text-cream/40">–</span> {fmt(hi)}
                </div>
                <p className="mt-3 text-xs text-cream/45">A rough guide only. Your final quote depends on the dishes you pick — we'll tailor it to you.</p>
              </div>
            </div>
          </Reveal>

          {/* right: enquiry */}
          <Reveal delay={0.15}>
            <div className="space-y-5 rounded-[2rem] border border-glow/15 bg-night/50 p-7 md:p-10">
              <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              <div>
                <div className="eyebrow mb-3 !text-[0.6rem] text-honey">Occasion</div>
                <div className="flex flex-wrap gap-2">
                  {occ.map((o) => (
                    <button key={o} onClick={() => setOccasion(o)} className={`rounded-full border px-4 py-2 text-sm transition-all ${occasion === o ? "border-honey bg-honey text-night" : "border-glow/20 text-cream/75 hover:border-glow"}`}>{o}</button>
                  ))}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
                <select className={field} value={where} onChange={(e) => setWhere(e.target.value)}>
                  <option>At Nine Bees</option>
                  <option>At my venue (catering)</option>
                  <option>Takeaway / delivery</option>
                </select>
              </div>
              <textarea className={`${field} resize-none`} rows={4} placeholder="Anything we should know? Veg / non-veg split, favourite dishes, timing…" value={notes} onChange={(e) => setNotes(e.target.value)} />
              <Btn href={url} external className="w-full">Send on WhatsApp →</Btn>
              <p className="text-center text-sm text-cream/50">
                Prefer to talk? Call <a href={`tel:${contact.phoneTel}`} className="text-glow underline-offset-4 hover:underline">{contact.phoneDisplay}</a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="Parties · Events · Catering"
        title="Celebrate"
        italic={["Celebrate"]}
        sub="From small gatherings to grand occasions, we've got the flavours covered."
        image={img.dinnerParty}
      >
        <div className="flex flex-wrap gap-4">
          <Btn onClick={() => document.getElementById("plan")?.scrollIntoView({ behavior: "smooth" })}>Plan an event</Btn>
          <Btn href={`tel:${contact.phoneTel}`} variant="ghost">Call for catering</Btn>
        </div>
      </PageHero>

      <section className="relative overflow-hidden bg-night px-6 pb-32 pt-8 md:px-12">
        <StringLights className="absolute inset-x-0 top-0 h-48 w-full opacity-70" sag={50} seg={220} />
        <div className="relative mx-auto max-w-7xl pt-40">
          <Heading eyebrow="Every kind of occasion" title="Whatever you're celebrating, bring the hive." italic={["hive."]} />
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {occasions.map((o, i) => (
              <Reveal key={o.t} delay={(i % 2) * 0.12}>
                <div className="group relative h-[28rem] overflow-hidden rounded-[2rem]" data-cursor="">
                  <img src={o.i} alt={o.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <div className="eyebrow mb-3 !text-[0.58rem] text-glow">0{i + 1}</div>
                    <h3 className="font-display text-4xl font-light leading-tight text-cream md:text-5xl">{o.t}</h3>
                    <p className="mt-3 max-w-sm translate-y-3 text-cream/70 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">{o.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee
        className="border-y border-glow/15 bg-night py-6 font-display text-3xl font-light italic text-glow/70 md:text-5xl"
        items={["Birthdays", "Kitty parties", "Family feasts", "Office lunches", "Anniversaries", "Catering"]}
      />

      <section className="relative overflow-hidden bg-night px-6 py-28 md:px-12 md:py-40">
        <div className="relative mx-auto max-w-7xl">
          <Heading eyebrow="How it works" title="Three easy steps to a very good party." italic={["good"]} />
          <Steps />
        </div>
      </section>

      <section className="relative grid bg-night lg:grid-cols-2">
        <ParallaxImg src={img.thaliNaan} className="min-h-[60vh]" speed={9} />
        <div className="flex flex-col justify-center bg-cream px-8 py-24 text-ink md:px-20">
          <div className="[--accent:#1b4aa0]">
            <Reveal><div className="eyebrow mb-8 flex items-center gap-4 text-sign"><HexDot className="h-2.5 w-2.5 bg-honey" /> What you get</div></Reveal>
            <h2 className="font-display text-5xl font-light leading-[1.02] md:text-6xl"><SplitWords text="Fresh, flexible, and fully flavoured." italic={["flavoured."]} /></h2>
          </div>
          <ul className="mt-10 space-y-5">
            {["Custom menus across Chinese, Indian, Thai & biryani", "Veg and non-veg spreads, planned side by side", "Cooked to order — fresh on the day, never reheated", "Garden dining at our place or catering at yours"].map((t, i) => (
              <Reveal key={t} delay={0.1 * i}>
                <li className="flex items-start gap-4 border-b border-ink/10 pb-5 text-lg"><HexDot className="mt-2 h-3 w-3 shrink-0 bg-honey" />{t}</li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <div className="mt-12 flex items-baseline gap-4">
              <span className="font-display text-7xl font-light text-sign"><Counter to={4} /></span>
              <span className="eyebrow !text-[0.62rem] text-ink/60">cuisines · one kitchen · endless menus</span>
            </div>
          </Reveal>
        </div>
      </section>

      <Planner />
    </>
  );
}
