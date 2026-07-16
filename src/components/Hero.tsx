"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";
import { DoricColumn } from "@/components/DoricColumn";
import { museumImages } from "@/lib/museum-images";

const artistName = process.env.NEXT_PUBLIC_ARTIST_NAME || "Elora";
const tagline =
  process.env.NEXT_PUBLIC_TAGLINE || "Quiet light. Honest frames.";

export function Hero() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] min-h-[100dvh] flex-col overflow-hidden">
      <div className="relative flex min-h-[100svh] min-h-[100dvh] flex-1 flex-col justify-end safe-px pb-[max(4rem,calc(var(--safe-bottom)+3rem))] pt-28 sm:px-10 sm:pb-20 lg:px-16">
        <SceneBackdrop
          src={museumImages.heroStatue.src}
          alt={museumImages.heroStatue.alt}
          positionClass="object-[50%_30%] sm:object-center"
          wash="hero"
          priority
          kenBurns
        />

        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[2] hidden w-[14%] max-w-[120px] items-center pl-2 text-museum-bone opacity-[0.12] sm:flex lg:pl-4"
          aria-hidden
        >
          <DoricColumn className="h-[75%] w-full" />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[14%] max-w-[120px] items-center justify-end pr-2 text-museum-bone opacity-[0.12] sm:flex lg:pr-4"
          aria-hidden
        >
          <DoricColumn className="h-[75%] w-full" mirror />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={entered ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="mb-5 font-display text-[11px] tracking-[0.4em] uppercase text-museum-gold/90"
          >
            The Gallery
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.3, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,11vw,6.5rem)] font-medium leading-[0.95] tracking-[0.04em] text-museum-bone drop-shadow-[0_2px_28px_rgba(0,0,0,0.55)]"
          >
            {artistName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.55 }}
            className="mt-5 max-w-md font-sans text-base leading-relaxed text-museum-bone/85 sm:text-lg"
          >
            {tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={entered ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-6 sm:mt-12"
          >
            <Link
              href="/gallery"
              className="group inline-flex min-h-11 items-center gap-3 border-b border-museum-gold/60 pb-1 font-sans text-xs tracking-[0.28em] uppercase text-museum-bone transition hover:border-museum-gold"
            >
              Enter The Gallery
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <a
              href="#exhibit"
              className="inline-flex min-h-11 items-center font-sans text-xs tracking-[0.22em] uppercase text-museum-bone/70 transition hover:text-museum-bone"
            >
              Wall
            </a>
            <Link
              href="#about"
              className="inline-flex min-h-11 items-center font-sans text-xs tracking-[0.22em] uppercase text-museum-bone/70 transition hover:text-museum-bone"
            >
              The Artist
            </Link>
          </motion.div>
        </div>
      </div>

      <GreekKeyBorder patternId="greek-key-hero-bottom" className="relative z-10" />
    </section>
  );
}
