import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        museum: {
          void: "#0f0f0f",
          charcoal: "#1a1a1a",
          slate: "#242424",
          ash: "#333333",
          mist: "#a89880",
          bone: "#e8e2d6",
          brass: "#C9A96E",
          brassDim: "#a88b52",
          gold: "#C9A96E",
          ink: "#e8e2d6",
          toast: "#1a1a1a",
          parchment: "#222222",
          cream: "#2a2a2a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Cinzel", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        spotlight:
          "0 0 50px 10px rgba(201, 169, 110, 0.12), 0 20px 40px rgba(0,0,0,0.45)",
        frame: "0 10px 28px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(201,169,110,0.15)",
      },
      animation: {
        "fade-up": "fadeUp 1.1s ease-out both",
        breathe: "breathe 8s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.55" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
