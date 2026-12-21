import { useEffect, useState, useCallback } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import TrayDrawer from "./components/TrayDrawer";
import SoundToggle from "./components/SoundToggle";
import Home from "./pages/Home";
import MenuPage from "./pages/Menu";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import Story from "./pages/Story";
import Reserve from "./pages/Reserve";

const titles: Record<string, string> = {
  "/": "Nine Bees & Co. — Restaurant · Dombivli East",
  "/menu": "The Menu — Nine Bees & Co.",
  "/gallery": "Moments & Reels — Nine Bees & Co.",
  "/events": "Parties, Events & Catering — Nine Bees & Co.",
  "/story": "The Hive — Nine Bees & Co.",
  "/reserve": "Reserve a Table — Nine Bees & Co.",
};

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(() => !sessionStorage.getItem("nb-intro"));
  const done = useCallback(() => {
    sessionStorage.setItem("nb-intro", "1");
    setLoading(false);
  }, []);

  // buttery smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.title = titles[location.pathname] ?? titles["/"];
  }, [location.pathname]);

  const toTop = () => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l) l.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  };

  return (
    <div className="grain relative min-h-screen overflow-x-clip bg-night">
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <Cursor />
      <Header />
      <TrayDrawer />
      <SoundToggle />

      <AnimatePresence mode="wait" onExitComplete={toTop}>
        <motion.main
          key={location.pathname}
          initial="initial"
          animate="enter"
          exit="exit"
          variants={{
            initial: { opacity: 1 },
            enter: { opacity: 1 },
            exit: { opacity: 0, transition: { duration: 0.35, delay: 0.55 } },
          }}
        >
          {/* honeycomb curtain */}
          <motion.div
            className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-navy"
            variants={{
              initial: { y: "0%" },
              enter: { y: "-100%", transition: { duration: 1, delay: loading ? 2.6 : 0.15, ease: [0.76, 0, 0.24, 1] } },
              exit: { y: ["100%", "0%"], transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } },
            }}
          >
            <div className="honeycomb-bg absolute inset-0 opacity-80" />
            <motion.div
              className="relative font-display text-4xl font-light italic text-glow"
              variants={{ initial: { opacity: 1 }, enter: { opacity: 0, transition: { duration: 0.3 } }, exit: { opacity: 1, transition: { delay: 0.3 } } }}
            >
              Nine Bees &amp; Co.
            </motion.div>
          </motion.div>

          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/events" element={<Events />} />
            <Route path="/story" element={<Story />} />
            <Route path="/reserve" element={<Reserve />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
