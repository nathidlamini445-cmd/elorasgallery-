"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Photo } from "@/lib/types";

type Props = {
  photo: Photo;
  index: number;
  onOpen: (index: number) => void;
};

export function PhotoFrame({ photo, index, onOpen }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.9,
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="masonry-item photo-spotlight"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="group relative z-[1] w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-museum-gold/60"
        aria-label={
          photo.caption
            ? `Open Official release ${photo.caption}`
            : `Open photograph ${index + 1}`
        }
      >
        {/* Ornate museum frame */}
        <div className="relative p-[3px] transition duration-700 group-hover:shadow-spotlight">
          <div
            className="absolute inset-0 rounded-[2px]"
            style={{
              background:
                "linear-gradient(145deg, #d4b87a 0%, #C9A96E 35%, #8a7349 70%, #C9A96E 100%)",
            }}
          />
          <div className="relative bg-[#1a1712] p-2.5 sm:p-3.5">
            <div className="relative border border-museum-gold/25 bg-museum-void p-1.5 sm:p-2">
              <div className="relative overflow-hidden bg-museum-void">
                <Image
                  src={photo.public_url}
                  alt={
                    photo.caption
                      ? `Official release — ${photo.caption}`
                      : `Photograph ${index + 1}`
                  }
                  width={photo.width || 2400}
                  height={photo.height || 3000}
                  className="h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.015]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>

        {/* Official release plaque */}
        <div className="mt-4 flex flex-col items-center px-2 text-center">
          <p className="font-display text-[10px] tracking-[0.35em] uppercase text-museum-gold/85">
            Official release
          </p>
          <div className="my-2 h-px w-10 bg-museum-gold/35" />
          <p className="font-display text-lg tracking-[0.08em] text-museum-bone transition group-hover:text-museum-gold sm:text-xl">
            {photo.caption}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
