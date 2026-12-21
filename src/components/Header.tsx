import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { useTray } from "../lib/tray";
import { contact, nav } from "../data/media";
import { silk } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(0);
  const { count, setOpen: openTray } = useTray();
  const loc = useLocation();

  useEffect(() => setOpen(false), [loc.pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > last && y > 500);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis?.[open ? "stop" : "start"]();
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open && loc.pathname !== "/menu" ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: silk }}
        className={`fixed inset-x-0 top-0 z-[60] transition-[background,backdrop-filter,padding] duration-500 ${
          scrolled && !open ? "bg-night/70 py-3 backdrop-blur-xl" : "py-6"
        }`}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-3 items-center px-5 md:px-10">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="group flex items-center gap-4"
            >
              <span className="relative flex h-3 w-9 flex-col justify-between">
                <span className={`block h-px w-full bg-cream transition-all duration-500 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
                <span className={`block h-px bg-cream transition-all duration-500 ${open ? "w-full -translate-y-[5.5px] -rotate-45" : "w-2/3 group-hover:w-full"}`} />
              </span>
              <span className="eyebrow hidden text-cream sm:block">{open ? "Close" : "Menu"}</span>
            </button>
            <nav className="hidden items-center gap-8 xl:flex">
              {nav.slice(1, 4).map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    `eyebrow relative !text-[0.62rem] transition-colors hover:text-glow ${isActive ? "text-glow" : "text-cream/70"}`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" className="mx-auto" aria-label="Nine Bees & Co. home">
            <Logo size={scrolled ? 34 : 42} withWord={false} className="text-cream transition-all duration-500" />
          </Link>

          <div className="flex items-center justify-end gap-3 md:gap-6">
            <a href={`tel:${contact.phoneTel}`} className="eyebrow hidden !text-[0.62rem] text-cream/70 transition-colors hover:text-glow lg:block">
              {contact.phoneDisplay}
            </a>
            <button
              onClick={() => openTray(true)}
              className="relative flex items-center gap-2 rounded-full border border-glow/30 px-4 py-2.5 text-cream transition-colors hover:border-glow hover:bg-glow/10"
              aria-label="Open order tray"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M4 8h16l-1.4 11a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 8Z" />
                <path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2" />
              </svg>
              <span className="eyebrow !text-[0.6rem]">Tray</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1 text-[0.65rem] font-semibold text-night"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link
              to="/reserve"
              className="eyebrow hidden rounded-full bg-honey px-6 py-3 !text-[0.62rem] font-medium text-night shadow-[0_0_30px_-6px_rgba(243,183,59,0.8)] transition-all hover:shadow-[0_0_44px_0_rgba(255,217,142,0.8)] md:block"
            >
              Reserve
            </Link>
          </div>
        </div>
      </motion.header>

      {/* full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[58] overflow-hidden bg-night"
            initial={{ clipPath: "circle(0% at 40px 40px)" }}
            animate={{ clipPath: "circle(150% at 40px 40px)" }}
            exit={{ clipPath: "circle(0% at 40px 40px)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-0 honeycomb-bg opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(27,74,160,0.35),transparent_55%)]" />
            <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-10 px-6 pb-10 pt-28 md:grid md:grid-cols-[1.1fr_1fr] md:px-14">
              <ul className="flex flex-col gap-1 md:gap-2">
                {nav.map((n, i) => (
                  <li key={n.to} className="overflow-hidden" onMouseEnter={() => setHovered(i)}>
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.35 + i * 0.07, duration: 1, ease: silk }}
                    >
                      <Link
                        to={n.to}
                        className="group flex items-baseline gap-5 py-1 font-display text-[2.6rem] font-light leading-[1.05] text-cream transition-all duration-500 hover:translate-x-4 hover:italic hover:text-glow sm:text-6xl md:text-[5.2rem]"
                      >
                        <span className="eyebrow !text-[0.6rem] text-honey/70">0{i + 1}</span>
                        {n.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <div className="hidden md:block">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-full">
                  <AnimatePresence mode="popLayout">
                    <motion.img
                      key={hovered}
                      src={nav[hovered].img}
                      alt=""
                      initial={{ opacity: 0, scale: 1.2 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.9, ease: silk }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap items-end justify-between gap-6 text-sm text-cream/60 md:col-span-2"
              >
                <p className="max-w-xs leading-relaxed">{contact.short}</p>
                <p className="eyebrow !text-[0.62rem] text-glow">Kitchen closes 11:30 PM</p>
                <a href={`tel:${contact.phoneTel}`} className="eyebrow !text-[0.62rem] text-cream hover:text-glow">
                  {contact.phoneDisplay}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
