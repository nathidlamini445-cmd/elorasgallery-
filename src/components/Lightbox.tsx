"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Photo } from "@/lib/types";

type Props = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ photos, index, onClose, onNavigate }: Props) {
  const open = index !== null && photos[index];
  const photo = open ? photos[index!] : null;

  const go = useCallback(
    (dir: -1 | 1) => {
      if (index === null || photos.length === 0) return;
      const next = (index + dir + photos.length) % photos.length;
      onNavigate(next);
    },
    [index, onNavigate, photos.length]
  );

  useEffect(() => {
    if (index === null) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onClose, go]);

  return (
    <AnimatePresence>
      {photo && index !== null ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption || "Photograph view"}
          className="fixed inset-0 z-50 flex flex-col bg-museum-void/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-museum-mist/70">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="font-sans text-[11px] tracking-[0.22em] uppercase text-museum-mist transition hover:text-museum-bone"
            >
              Close
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-12">
            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photograph"
                  className="absolute left-2 top-1/2 z-10 -translate-y-1/2 p-3 text-museum-mist/60 transition hover:text-museum-bone sm:left-4"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photograph"
                  className="absolute right-2 top-1/2 z-10 -translate-y-1/2 p-3 text-museum-mist/60 transition hover:text-museum-bone sm:right-4"
                >
                  →
                </button>
              </>
            ) : null}

            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative p-[2px]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(145deg, #d4b87a 0%, #C9A96E 40%, #8a7349 100%)",
                  }}
                />
                <div className="relative bg-[#1a1712] p-2 sm:p-3">
                  <Image
                    src={photo.public_url}
                    alt={
                      photo.caption
                        ? `Official release — ${photo.caption}`
                        : `Photograph ${index + 1}`
                    }
                    width={photo.width || 2400}
                    height={photo.height || 3000}
                    className="max-h-[68svh] w-auto object-contain"
                    sizes="100vw"
                    priority
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
              {photo.caption ? (
                <div className="mt-5 text-center">
                  <p className="font-display text-[10px] tracking-[0.35em] uppercase text-museum-gold/85">
                    Official release
                  </p>
                  <div className="mx-auto my-2 h-px w-10 bg-museum-gold/35" />
                  <p className="font-display text-xl tracking-[0.08em] text-museum-bone sm:text-2xl">
                    {photo.caption}
                  </p>
                </div>
              ) : null}
            </motion.div>
          </div>

          {/* Tap backdrop to close on mobile */}
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute inset-0 -z-10"
            onClick={onClose}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
