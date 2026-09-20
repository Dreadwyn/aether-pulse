import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07070B",
          900: "#0E0E16",
          800: "#161622",
          700: "#1F1F30",
        },
        paper: {
          50: "#F7F4EE",
          100: "#EFE9DC",
          200: "#E2D8C4",
        },
        aurora: {
          DEFAULT: "#8B6CFF",
          muted: "#6E54D4",
          glow: "rgba(139, 108, 255, 0.45)",
        },
        pulse: {
          DEFAULT: "#3EE0C8",
          muted: "#27B8A5",
          glow: "rgba(62, 224, 200, 0.4)",
        },
        ember: {
          DEFAULT: "#FF8A5B",
          glow: "rgba(255, 138, 91, 0.35)",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px var(--tw-shadow-color)",
        glass: "0 8px 40px -16px rgba(7, 7, 11, 0.45)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 1px 1px, rgba(139,108,255,0.18) 1px, transparent 0)",
        "hero-aurora":
          "radial-gradient(ellipse 80% 50% at 20% -10%, rgba(139,108,255,0.35), transparent 55%), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(62,224,200,0.22), transparent 50%), radial-gradient(ellipse 50% 30% at 50% 100%, rgba(255,138,91,0.12), transparent 50%)",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.8s ease-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
