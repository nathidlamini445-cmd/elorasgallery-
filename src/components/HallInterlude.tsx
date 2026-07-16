"use client";

import { motion } from "framer-motion";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";
import { museumImages } from "@/lib/museum-images";

export function HallInterlude() {
  return (
    <section className="relative overflow-hidden" aria-label="Gallery passage">
      <div className="relative flex min-h-[38svh] items-end safe-px pb-10 pt-16 sm:min-h-[42vh] sm:px-10 sm:pb-14 lg:px-16">
        <SceneBackdrop
          src={museumImages.apolloProfile.src}
          alt={museumImages.apolloProfile.alt}
          positionClass="object-[45%_25%] sm:object-center"
          wash="hero"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-lg font-display text-2xl leading-snug tracking-[0.04em] text-museum-bone drop-shadow-md sm:text-3xl"
        >
          Light finds the marble first.
        </motion.p>
      </div>
      <GreekKeyBorder patternId="greek-key-hall" />
    </section>
  );
}
