import { useState } from "react";
import { Btn, Heading, HexDot, PageHero, Reveal } from "../components/ui";
import { contact, img } from "../data/media";
import { Link } from "react-router-dom";

const occasions = ["Casual dinner", "Birthday", "Date night", "Family", "Friends", "Celebration"];
const slots = ["12:30 PM", "1:30 PM", "4:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"];
const services = ["Dine-in", "Takeaway", "Free delivery", "Drive-through", "No-contact delivery", "Parties & events"];

export default function Reserve() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("8:00 PM");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Casual dinner");
  const [notes, setNotes] = useState("");

  const msg = `Hello Nine Bees & Co.! I'd like to reserve a table.\n\n• Name: ${name || "—"}\n• Phone: ${phone || "—"}\n• Date: ${date || "—"}\n• Time: ${time}\n• Guests: ${guests}\n• Occasion: ${occasion}${notes ? `\n• Notes: ${notes}` : ""}\n\nPlease confirm. Thank you!`;
  const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
  const today = new Date().toISOString().split("T")[0];

  const field = "w-full rounded-xl border border-glow/20 bg-night/40 px-4 py-3.5 text-cream placeholder:text-cream/35 focus:border-glow focus:outline-none [color-scheme:dark]";

  return (
    <>
      <PageHero
        eyebrow="Dine-in · Takeaway · Delivery"
        title="Reserve"
        italic={["Reserve"]}
        sub="Save a spot under the lights. Tell us when, and we'll keep the best table warm."
        image={img.nightGarden}
      />

      <section className="relative overflow-hidden bg-night px-5 pb-32 pt-10 md:px-12">
        <div className="honeycomb-bg absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(27,74,160,0.35),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-glow/15 bg-navy/70 p-7 backdrop-blur-md md:p-12">
              <div className="eyebrow mb-3 text-honey">Book a table</div>
              <h2 className="font-display text-5xl font-light text-cream">When shall we expect you?</h2>

              <div className="mt-10 space-y-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  <input className={field} placeholder="Phone number" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="grid items-end gap-5 sm:grid-cols-2">
                  <div>
                    <div className="eyebrow mb-3 !text-[0.6rem] text-honey">Date</div>
                    <input type="date" min={today} className={field} value={date} onChange={(e) => setDate(e.target.value)} />
                  </div>
                  <div>
                    <div className="eyebrow mb-3 !text-[0.6rem] text-honey">Guests</div>
                    <div className="flex items-center justify-between rounded-xl border border-glow/20 bg-night/40 px-3 py-2">
                      <button onClick={() => setGuests(Math.max(1, guests - 1))} className="h-10 w-10 rounded-full text-2xl text-cream hover:bg-glow/15" aria-label="Fewer guests">−</button>
                      <span className="font-display text-3xl text-cream">{guests}</span>
                      <button onClick={() => setGuests(Math.min(40, guests + 1))} className="h-10 w-10 rounded-full text-2xl text-cream hover:bg-glow/15" aria-label="More guests">+</button>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="eyebrow mb-3 !text-[0.6rem] text-honey">Time</div>
                  <div className="flex flex-wrap gap-2">
                    {slots.map((s) => (
                      <button key={s} onClick={() => setTime(s)} className={`rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${time === s ? "border-honey bg-honey text-night shadow-[0_0_24px_-4px_rgba(243,183,59,0.9)]" : "border-glow/20 text-cream/75 hover:border-glow"}`}>{s}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="eyebrow mb-3 !text-[0.6rem] text-honey">Occasion</div>
                  <div className="flex flex-wrap gap-2">
                    {occasions.map((o) => (
                      <button key={o} onClick={() => setOccasion(o)} className={`rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${occasion === o ? "border-honey bg-honey text-night" : "border-glow/20 text-cream/75 hover:border-glow"}`}>{o}</button>
                    ))}
                  </div>
                </div>

                <textarea className={`${field} resize-none`} rows={3} placeholder="Special requests — a cake, a quiet corner, allergies…" value={notes} onChange={(e) => setNotes(e.target.value)} />

                <div className="flex flex-wrap items-center gap-4">
                  <Btn href={url} external>Confirm on WhatsApp →</Btn>
                  <Btn href={`tel:${contact.phoneTel}`} variant="ghost">Call instead</Btn>
                </div>
                <p className="text-sm text-cream/45">This opens WhatsApp with your details filled in. Our team will confirm your table.</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[2rem] border border-glow/15 bg-navy/70">
                <div className="relative h-72 md:h-80">
                  <iframe title="Nine Bees & Co. on the map" src={contact.embed} loading="lazy" className="map-dusk h-full w-full border-0" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(5,12,29,0.7)]" />
                </div>
                <div className="space-y-6 p-8">
                  <div>
                    <div className="eyebrow mb-2 !text-[0.6rem] text-honey">Address</div>
                    <p className="text-lg leading-relaxed text-cream/85">{contact.address}</p>
                    <p className="mt-1 text-xs text-cream/40">Plus code · {contact.plus}</p>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <div className="eyebrow mb-2 !text-[0.6rem] text-honey">Hours</div>
                      <p className="font-display text-2xl text-cream">Open · closes 11:30 PM</p>
                    </div>
                    <div>
                      <div className="eyebrow mb-2 !text-[0.6rem] text-honey">Phone</div>
                      <a href={`tel:${contact.phoneTel}`} className="font-display text-2xl text-cream hover:text-glow">{contact.phoneDisplay}</a>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Btn href={contact.mapsUrl} external>Get directions ↗</Btn>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[2rem] border border-glow/15 bg-navy/70 p-8">
                <div className="eyebrow mb-5 text-honey">Ways to dine with us</div>
                <div className="flex flex-wrap gap-3">
                  {services.map((s) => (
                    <span key={s} className="flex items-center gap-2 rounded-full border border-glow/25 px-4 py-2 text-sm text-cream/85"><HexDot className="h-2 w-2 bg-honey" />{s}</span>
                  ))}
                </div>
                <p className="mt-6 text-sm text-cream/55">₹200–400 per person · Craving something at home?</p>
                <Link to="/menu" className="eyebrow mt-4 inline-block text-glow underline-offset-8 hover:underline">Build your order →</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-24 text-center text-ink">
        <Heading dark align="center" eyebrow="Walk-ins welcome" title="No booking? Just come glow with us." italic={["glow"]} />
      </section>
    </>
  );
}
