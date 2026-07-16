"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, animate, PanInfo } from "framer-motion";
import type { Photo } from "@/lib/types";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";

type Props = {
  photos: Photo[];
};

export function GallerySlider({ photos }: Props) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const total = photos.length;

  // Measure slide width
  useEffect(() => {
    function measure() {
      if (viewportRef.current) {
        setWidth(viewportRef.current.offsetWidth);
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Keep track aligned with index
  useEffect(() => {
    if (!width) return;
    const controls = animate(x, -index * width, {
      type: "spring",
      stiffness: 260,
      damping: 32,
      mass: 0.8,
    });
    return () => controls.stop();
  }, [index, width, x]);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (total === 0) return;
      setIndex((current) => (current + dir + total) % total);
    },
    [total]
  );

  const jumpTo = useCallback((next: number) => {
    setIndex(next);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (!width) return;
    const threshold = Math.min(90, width * 0.2);
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    // Prefer velocity / drag distance; fall back to nearest slide
    let next = Math.round(-x.get() / width);
    if (offset < -threshold || velocity < -450) {
      next = Math.min(Math.floor(-x.get() / width) + 1, total - 1);
    } else if (offset > threshold || velocity > 450) {
      next = Math.max(Math.ceil(-x.get() / width) - 1, 0);
    }
    next = Math.max(0, Math.min(total - 1, next));

    setIndex(next);
    animate(x, -next * width, {
      type: "spring",
      stiffness: 280,
      damping: 32,
      mass: 0.85,
    });
  }

  if (total === 0) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-white-marble px-6 text-center">
        <p className="font-display text-2xl text-[#2a2218]">
          The walls are waiting for more pieces.
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[100svh] min-h-[100dvh] flex-col bg-white-marble text-[#2a2218]">
      <header className="relative z-20 flex items-center justify-between safe-px safe-pt-nav pb-3 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="font-display text-lg tracking-[0.12em] text-[#2a2218] transition hover:text-[#C9A96E]"
        >
          The Gallery
        </Link>
        <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#6e5c48]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </header>

      <GreekKeyBorder patternId="greek-key-slider-top" />

      <div className="relative flex flex-1 flex-col justify-center overflow-hidden pb-6 pt-4">
        {/* Draggable horizontal track */}
        <div
          ref={viewportRef}
          className="relative w-full touch-pan-y overflow-hidden"
        >
          <motion.div
            className="flex cursor-grab active:cursor-grabbing"
            style={{ x }}
            drag={width ? "x" : false}
            dragConstraints={
              width
                ? { left: -(total - 1) * width, right: 0 }
                : { left: 0, right: 0 }
            }
            dragElastic={0.12}
            onDragEnd={onDragEnd}
          >
            {photos.map((item, i) => (
              <figure
                key={item.id}
                className="flex shrink-0 flex-col items-center px-4 sm:px-12"
                style={{
                  width: width ? `${width}px` : "100vw",
                  minWidth: width ? `${width}px` : "100vw",
                }}
                aria-hidden={i !== index}
              >
                <div className="relative w-full max-w-4xl select-none">
                  <div
                    className="p-[3px] shadow-[0_24px_60px_rgba(42,34,24,0.12)]"
                    style={{
                      background:
                        "linear-gradient(145deg, #e8d5a8 0%, #C9A96E 40%, #a88b52 100%)",
                    }}
                  >
                    <div className="bg-[#faf8f4] p-3 sm:p-5">
                      <div className="relative flex max-h-[58svh] items-center justify-center overflow-hidden bg-white sm:max-h-[64svh]">
                        <Image
                          src={item.public_url}
                          alt={
                            item.caption
                              ? `Official release — ${item.caption}`
                              : `Photograph ${i + 1}`
                          }
                          width={item.width || 2400}
                          height={item.height || 3000}
                          className="pointer-events-none h-auto max-h-[58svh] w-auto max-w-full object-contain sm:max-h-[64svh]"
                          sizes="(max-width: 768px) 100vw, 1200px"
                          priority={i === 0 || i === index}
                          quality={100}
                          unoptimized
                          draggable={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <figcaption className="mt-6 text-center">
                  <p className="font-display text-[10px] tracking-[0.35em] uppercase text-[#C9A96E]">
                    Official release
                  </p>
                  <div className="mx-auto my-2 h-px w-10 bg-[#C9A96E]/50" />
                  <p className="font-display text-2xl tracking-[0.08em] text-[#2a2218] sm:text-3xl">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex w-full max-w-md items-center justify-between gap-4 self-center px-6 sm:mt-8">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Previous photograph"
            className="inline-flex min-h-12 min-w-12 items-center justify-center border border-[#C9A96E]/50 bg-white font-display text-xl text-[#C9A96E] shadow-sm transition hover:border-[#C9A96E] hover:bg-[#C9A96E]/10 disabled:opacity-30"
          >
            ←
          </button>

          <div className="flex flex-1 flex-col items-center gap-3">
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#6e5c48]">
              Slide
            </p>
            <div className="flex w-full items-center gap-1.5">
              {photos.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to ${item.caption || `photo ${i + 1}`}`}
                  onClick={() => jumpTo(i)}
                  className={`h-1.5 flex-1 transition-all duration-300 ${
                    i === index
                      ? "bg-[#C9A96E]"
                      : "bg-[#d6c4ae] hover:bg-[#C9A96E]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            disabled={index === total - 1}
            aria-label="Next photograph"
            className="inline-flex min-h-12 min-w-12 items-center justify-center border border-[#C9A96E]/50 bg-white font-display text-xl text-[#C9A96E] shadow-sm transition hover:border-[#C9A96E] hover:bg-[#C9A96E]/10 disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>

      <GreekKeyBorder patternId="greek-key-slider-bottom" />

      <footer className="safe-px py-4 text-center sm:px-10">
        <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#6e5c48]/70">
          Drag, swipe, or use arrows
        </p>
      </footer>
    </div>
  );
}
