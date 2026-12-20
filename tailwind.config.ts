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
          950: "#07080D",
          900: "#0B0D14",
          800: "#11141C",
          700: "#1A1E28",
        },
        paper: {
          50: "#F5F7FA",
          100: "#ECEFF4",
          200: "#DDE2EA",
        },
        aurora: {
          DEFAULT: "#3B82F6",
          muted: "#2563EB",
          glow: "rgba(59, 130, 246, 0.2)",
        },
        pulse: {
          DEFAULT: "#4CC38A",
          muted: "#2EA46E",
          glow: "rgba(76, 195, 138, 0.2)",
        },
        ember: {
          DEFAULT: "#D4A36A",
          glow: "rgba(212, 163, 106, 0.2)",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 1px 2px rgba(0, 0, 0, 0.08)",
        glass: "0 8px 24px -12px rgba(7, 8, 13, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
