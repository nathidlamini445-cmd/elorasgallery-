"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { isAmbientEnabled, setAmbientEnabled } from "@/lib/sound";

export function AmbientToggle() {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOn(isAmbientEnabled());
    setReady(true);
  }, []);

  async function toggle() {
    const next = !on;
    setOn(next);
    await setAmbientEnabled(next);
  }

  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute museum ambience" : "Enable museum ambience"}
      className="group fixed bottom-[max(1.25rem,calc(var(--safe-bottom)+0.75rem))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex min-h-11 items-center gap-2.5 rounded-full border border-museum-gold/25 bg-museum-charcoal/90 px-4 py-2.5 text-xs tracking-[0.18em] uppercase text-museum-mist shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:border-museum-gold/50 hover:text-museum-bone"
    >
      <span className="relative flex h-3 w-3 items-center justify-center">
        <span
          className={`absolute inset-0 rounded-full ${
            on ? "bg-museum-gold/40 animate-breathe" : "bg-museum-ash"
          }`}
        />
        <span
          className={`relative h-1.5 w-1.5 rounded-full ${
            on ? "bg-museum-gold" : "bg-museum-mist/50"
          }`}
        />
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={on ? "on" : "off"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
        >
          {on ? "Ambience" : "Quiet"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
