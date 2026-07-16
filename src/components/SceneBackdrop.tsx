"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  src: string;
  alt?: string;
  positionClass?: string;
  wash?: "hero" | "section" | "soft" | "none";
  priority?: boolean;
  className?: string;
  kenBurns?: boolean;
};

const washClass: Record<NonNullable<Props["wash"]>, string> = {
  hero: "photo-wash-hero",
  section: "photo-wash-section",
  soft: "photo-wash-soft",
  none: "",
};

export function SceneBackdrop({
  src,
  alt = "",
  positionClass = "object-center",
  wash = "section",
  priority = false,
  className = "",
  kenBurns = false,
}: Props) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden={!alt}
    >
      <motion.div
        className="absolute inset-0"
        initial={kenBurns ? { scale: 1.06 } : false}
        animate={kenBurns ? { scale: 1 } : undefined}
        transition={
          kenBurns ? { duration: 16, ease: [0.22, 1, 0.36, 1] } : undefined
        }
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className={`object-cover ${positionClass}`}
          quality={90}
        />
      </motion.div>
      {wash !== "none" ? (
        <div className={`absolute inset-0 ${washClass[wash]}`} />
      ) : null}
    </div>
  );
}
