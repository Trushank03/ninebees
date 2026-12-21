import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { contact } from "../data/media";

export interface TrayLine {
  key: string;
  name: string;
  variant?: string;
  price: number;
  qty: number;
}

interface TrayCtx {
  lines: TrayLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (name: string, price: number, variant?: string) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  clear: () => void;
  whatsappUrl: (note?: string) => string;
  toast: string | null;
}

const Ctx = createContext<TrayCtx | null>(null);
const STORE = "ninebees.tray.v1";

export function TrayProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<TrayLine[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORE) || "[]");
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((name: string, price: number, variant?: string) => {
    const key = `${name}|${variant ?? ""}`;
    setLines((prev) => {
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { key, name, variant, price, qty: 1 }];
    });
    setToast(`${name}${variant ? ` (${variant})` : ""} added to your tray`);
  }, []);

  const inc = useCallback(
    (key: string) => setLines((p) => p.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))),
    []
  );
  const dec = useCallback(
    (key: string) =>
      setLines((p) =>
        p.flatMap((l) => (l.key === key ? (l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []) : [l]))
      ),
    []
  );
  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);
  const total = useMemo(() => lines.reduce((s, l) => s + l.qty * l.price, 0), [lines]);

  const whatsappUrl = useCallback(
    (note?: string) => {
      const body = lines
        .map((l) => `• ${l.qty} × ${l.name}${l.variant ? ` (${l.variant})` : ""} — ₹${l.qty * l.price}`)
        .join("\n");
      const msg = `Hello Nine Bees & Co.! I'd like to place an order:\n\n${body}\n\nTotal: ₹${total}${
        note ? `\n\nNote: ${note}` : ""
      }\n\nPlease confirm timing. Thank you!`;
      return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    },
    [lines, total]
  );

  return (
    <Ctx.Provider
      value={{ lines, count, total, open, setOpen, add, inc, dec, clear, whatsappUrl, toast }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useTray() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTray must be inside TrayProvider");
  return c;
}
