"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";
import { museumImages } from "@/lib/museum-images";

const artistName = process.env.NEXT_PUBLIC_ARTIST_NAME || "Elora";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-8 overflow-hidden">
      <div className="relative safe-px py-24 sm:px-8 sm:py-32 lg:px-12">
        <SceneBackdrop
          src={museumImages.marbleClose.src}
          alt={museumImages.marbleClose.alt}
          positionClass="object-cover object-center"
          wash="soft"
        />

        <div className="relative z-10 mx-auto grid max-w-5xl gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="photo-spotlight lg:col-span-5"
          >
            <div className="relative z-[1] frame-mat p-2.5 sm:p-3">
              <div className="relative aspect-[3/4] overflow-hidden bg-museum-slate">
                <Image
                  src={museumImages.artistPortrait.src}
                  alt={`${artistName}, photographer`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pb-6"
          >
            <p className="mb-4 font-display text-[11px] tracking-[0.4em] uppercase text-museum-gold">
              The Artist
            </p>
            <h2 className="font-display text-4xl tracking-[0.06em] text-museum-bone sm:text-5xl">
              {artistName}
            </h2>
            <div className="mt-8 space-y-5 font-sans text-[15px] leading-relaxed text-museum-mist sm:text-base">
              <p>
                Working in quiet rooms and open weather, {artistName} collects
                the in-between moments — light that almost leaves, faces that
                almost speak.
              </p>
              <p>
                This exhibit is a private museum made public: a slow walk through
                frames chosen for atmosphere over spectacle. Nothing here is
                rushed. Look until the room settles around you.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <GreekKeyBorder patternId="greek-key-about" />
    </section>
  );
}
