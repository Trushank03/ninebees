import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTray } from "../lib/tray";
import { Bee } from "./Logo";
import { Link } from "react-router-dom";

export default function TrayDrawer() {
  const { open, setOpen, lines, inc, dec, clear, total, count, whatsappUrl, toast } = useTray();
  const [note, setNote] = useState("");

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[80] bg-night/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-md flex-col border-l border-glow/15 bg-navy text-cream"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
            >
              <div className="honeycomb-bg pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative flex items-center justify-between border-b border-glow/15 px-7 py-6">
                <div>
                  <div className="eyebrow text-honey">Your tray</div>
                  <div className="font-display text-3xl font-light">{count} {count === 1 ? "dish" : "dishes"}</div>
                </div>
                <button onClick={() => setOpen(false)} className="eyebrow rounded-full border border-glow/30 px-4 py-2 !text-[0.6rem] hover:bg-glow/10">
                  Close
                </button>
              </div>

              <div className="relative flex-1 overflow-y-auto px-7 py-4">
                {lines.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Bee className="float-y w-20" color="#ffd98e" body="#f3b73b" />
                    <p className="mt-6 font-display text-3xl font-light italic">The hive is empty.</p>
                    <p className="mt-2 max-w-[16rem] text-sm text-cream/60">
                      Add dishes from the menu and send your order straight to our kitchen on WhatsApp.
                    </p>
                    <Link
                      to="/menu"
                      onClick={() => setOpen(false)}
                      className="eyebrow mt-8 rounded-full bg-honey px-7 py-3.5 !text-[0.62rem] text-night"
                    >
                      Browse the menu
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-glow/10">
                    <AnimatePresence initial={false}>
                      {lines.map((l) => (
                        <motion.li
                          key={l.key}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex items-center justify-between gap-4 overflow-hidden py-4"
                        >
                          <div className="min-w-0">
                            <div className="font-display text-xl leading-tight">{l.name}</div>
                            <div className="text-xs text-cream/50">
                              {l.variant ? `${l.variant} · ` : ""}₹{l.price} each
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <div className="flex items-center rounded-full border border-glow/25">
                              <button onClick={() => dec(l.key)} className="h-8 w-8 text-lg hover:text-glow">−</button>
                              <span className="w-5 text-center text-sm">{l.qty}</span>
                              <button onClick={() => inc(l.key)} className="h-8 w-8 text-lg hover:text-glow">+</button>
                            </div>
                            <div className="w-16 text-right font-display text-xl">₹{l.price * l.qty}</div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {lines.length > 0 && (
                <div className="relative space-y-4 border-t border-glow/15 bg-night/60 px-7 py-6">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note — spice level, table number, pickup time…"
                    rows={2}
                    className="w-full resize-none rounded-xl border border-glow/20 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-glow focus:outline-none"
                  />
                  <div className="flex items-end justify-between">
                    <button onClick={clear} className="eyebrow !text-[0.58rem] text-cream/50 underline-offset-4 hover:text-glow hover:underline">
                      Clear tray
                    </button>
                    <div className="text-right">
                      <div className="eyebrow !text-[0.58rem] text-cream/50">Estimated total</div>
                      <div className="font-display text-4xl text-glow">₹{total}</div>
                    </div>
                  </div>
                  <a
                    href={whatsappUrl(note)}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow flex w-full items-center justify-center gap-3 rounded-full bg-honey py-4 !text-[0.68rem] text-night shadow-[0_0_40px_-8px_rgba(243,183,59,0.9)] transition-shadow hover:shadow-[0_0_60px_0_rgba(255,217,142,0.8)]"
                  >
                    Send order on WhatsApp →
                  </a>
                  <p className="text-center text-[0.7rem] text-cream/40">Taxes & packing extra, confirmed by our team.</p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[85] flex -translate-x-1/2 items-center gap-3 rounded-full border border-glow/30 bg-navy/90 px-5 py-3 text-sm text-cream shadow-[0_0_40px_-10px_rgba(255,217,142,0.6)] backdrop-blur-md"
          >
            <span className="hex-v h-3 w-3 bg-honey" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
