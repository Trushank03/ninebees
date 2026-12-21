import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Bee } from "./Logo";

// A soft lamp of light that follows the cursor, a precise ring, and a tiny bee
// that lazily trails behind. Desktop / fine pointers only.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [flip, setFlip] = useState(false);
  const lastX = useRef(0);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const lampX = useSpring(mx, { stiffness: 70, damping: 18, mass: 0.8 });
  const lampY = useSpring(my, { stiffness: 70, damping: 18, mass: 0.8 });
  const ringX = useSpring(mx, { stiffness: 380, damping: 30 });
  const ringY = useSpring(my, { stiffness: 380, damping: 30 });
  const beeX = useSpring(mx, { stiffness: 28, damping: 11, mass: 1.2 });
  const beeY = useSpring(my, { stiffness: 28, damping: 11, mass: 1.2 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (Math.abs(e.clientX - lastX.current) > 6) {
        setFlip(e.clientX < lastX.current);
        lastX.current = e.clientX;
      }
      const el = (e.target as HTMLElement)?.closest?.("a,button,[data-cursor],input,textarea,select,label");
      setHover(!!el);
      setLabel((el as HTMLElement | null)?.dataset?.cursor || "");
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("has-cursor");
    };
  }, [mx, my]);

  if (!enabled) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* lamp */}
      <motion.div
        style={{ x: lampX, y: lampY }}
        className="absolute left-0 top-0 -ml-[260px] -mt-[260px] h-[520px] w-[520px] rounded-full mix-blend-screen"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(255,217,142,0.16)_0%,rgba(255,190,100,0.06)_35%,transparent_68%)]" />
      </motion.div>
      {/* ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{ width: hover ? (label ? 92 : 56) : 12, height: hover ? (label ? 92 : 56) : 12 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="flex items-center justify-center rounded-full border border-glow/80 bg-glow/10 backdrop-blur-[1px]"
          style={{ x: "-50%", y: "-50%" }}
        >
          {label && <span className="eyebrow !text-[0.55rem] !tracking-[0.2em] text-glow">{label}</span>}
        </motion.div>
      </motion.div>
      {/* trailing bee */}
      <motion.div style={{ x: beeX, y: beeY }} className="absolute left-0 top-0">
        <div className="float-y -ml-1 mt-5 w-9 drop-shadow-[0_0_14px_rgba(255,217,142,0.85)]" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
          <Bee color="#ffd98e" body="#f3b73b" />
        </div>
      </motion.div>
    </div>
  );
}
