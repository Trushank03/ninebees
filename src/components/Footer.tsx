import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import Bokeh from "./Bokeh";
import { Btn, Marquee, Reveal } from "./ui";
import { contact, nav } from "../data/media";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(27,74,160,0.45),transparent_65%)]" />
      <Bokeh count={22} intensity={0.7} />

      {/* CTA */}
      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-32 text-center md:px-12">
        <Reveal>
          <div className="eyebrow mb-8 text-honey">Pull up a chair</div>
          <h2 className="font-display text-6xl font-light leading-[0.95] text-cream md:text-[8.5rem]">
            Your table is <span className="italic text-glow text-glow-warm">glowing</span>
            <br /> and waiting.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Btn to="/reserve">Reserve a table</Btn>
            <Btn href={`tel:${contact.phoneTel}`} variant="ghost">Call {contact.phoneDisplay}</Btn>
          </div>
        </Reveal>
      </div>

      <Marquee
        className="relative border-y border-glow/10 py-6 font-display text-3xl font-light italic text-cream/25 md:text-5xl"
        items={["Dum Biryani", "Steamed Momos", "Tandoori", "Hakka Noodles", "Thai Curries", "Boba", "Schezwan", "Thali"]}
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-[1.3fr_1fr_1fr_1.2fr] md:px-12">
        <div>
          <Logo size={64} className="text-cream" />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-cream/55">
            Unforgettable flavourful experiences. From small gatherings to grand occasions, we've got the flavours covered.
          </p>
        </div>
        <div>
          <div className="eyebrow mb-6 text-honey">Explore</div>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="font-display text-2xl font-light text-cream/80 transition-all hover:pl-2 hover:text-glow hover:italic">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-6 text-honey">Hours</div>
          <p className="font-display text-2xl font-light text-cream/80">Open daily</p>
          <p className="mt-1 text-sm text-cream/55">Kitchen closes at 11:30 PM</p>
          <div className="eyebrow mt-8 mb-3 text-honey">Services</div>
          <p className="text-sm leading-relaxed text-cream/55">
            Dine-in · Takeaway · Free delivery · Drive-through · No-contact delivery · Parties & events · Catering
          </p>
        </div>
        <div>
          <div className="eyebrow mb-6 text-honey">Find us</div>
          <p className="text-sm leading-relaxed text-cream/70">{contact.address}</p>
          <a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="eyebrow mt-4 inline-block !text-[0.62rem] text-glow underline-offset-8 hover:underline">
            Get directions ↗
          </a>
          <a href={`tel:${contact.phoneTel}`} className="mt-8 block font-display text-3xl font-light text-cream hover:text-glow">
            {contact.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="relative select-none overflow-hidden px-4 pt-4 text-center font-brand text-[22vw] font-bold leading-[0.8] tracking-tighter outline-text">
        Nine Bees
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-glow/10 px-6 py-6 text-xs text-cream/40 md:px-12">
        <span>© {new Date().getFullYear()} Nine Bees &amp; Co. All rights reserved.</span>
        <span className="eyebrow !text-[0.58rem]">Dombivli East · Maharashtra</span>
      </div>
    </footer>
  );
}
