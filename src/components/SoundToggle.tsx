import { useEffect, useRef, useState } from "react";

// Optional ambient soundscape generated live with Web Audio: a warm drone pad,
// a breath of night air, and the occasional soft wind-chime. Off by default.
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const chimeTimer = useRef<number | undefined>(undefined);

  const chime = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    const notes = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77];
    const f = notes[Math.floor(Math.random() * notes.length)];
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4);
    o.connect(g).connect(master);
    o.start();
    o.stop(ctx.currentTime + 4.2);
    chimeTimer.current = window.setTimeout(chime, 3500 + Math.random() * 7000);
  };

  const start = async () => {
    if (!ctxRef.current) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1100;
      master.connect(lp).connect(ctx.destination);

      // pad: A major-ish drone
      [110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        o.type = i % 2 ? "triangle" : "sine";
        o.frequency.value = f;
        o.detune.value = (Math.random() - 0.5) * 10;
        g.gain.value = 0.07;
        lfo.frequency.value = 0.05 + Math.random() * 0.12;
        lg.gain.value = 0.045;
        lfo.connect(lg).connect(g.gain);
        o.connect(g).connect(master);
        o.start();
        lfo.start();
      });

      // air: filtered noise
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const n = ctx.createBufferSource();
      n.buffer = buf;
      n.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 520;
      bp.Q.value = 0.6;
      const ng = ctx.createGain();
      ng.gain.value = 0.035;
      n.connect(bp).connect(ng).connect(master);
      n.start();

      ctxRef.current = ctx;
      masterRef.current = master;
    }
    const ctx = ctxRef.current!;
    await ctx.resume();
    masterRef.current!.gain.cancelScheduledValues(ctx.currentTime);
    masterRef.current!.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5);
    chimeTimer.current = window.setTimeout(chime, 1500);
  };

  const stop = () => {
    const ctx = ctxRef.current;
    if (!ctx || !masterRef.current) return;
    clearTimeout(chimeTimer.current);
    masterRef.current.gain.cancelScheduledValues(ctx.currentTime);
    masterRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
    setTimeout(() => ctx.suspend(), 1200);
  };

  useEffect(
    () => () => {
      clearTimeout(chimeTimer.current);
      ctxRef.current?.close();
    },
    []
  );

  return (
    <button
      onClick={() => {
        if (on) stop();
        else start();
        setOn(!on);
      }}
      data-cursor="Sound"
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      className="fixed bottom-5 left-5 z-[55] flex items-center gap-3 rounded-full border border-glow/25 bg-night/60 px-4 py-3 backdrop-blur-md transition-colors hover:border-glow/70"
    >
      <span className="flex h-4 items-end gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] rounded-full bg-glow"
            style={{
              height: on ? undefined : 3,
              animation: on ? `eq 1.${i + 1}s ${i * 0.12}s ease-in-out infinite alternate` : undefined,
            }}
          />
        ))}
      </span>
      <span className="eyebrow hidden !text-[0.58rem] !tracking-[0.25em] text-cream/80 sm:inline">
        {on ? "Ambience on" : "Ambience"}
      </span>
      <style>{`@keyframes eq { from { height: 3px } to { height: 16px } }`}</style>
    </button>
  );
}
