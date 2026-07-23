import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#7A1712",
          dark: "#4E0F0C",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8C766",
        },
        cream: {
          DEFAULT: "#F4E9D8",
          dark: "#EADCC2",
        },
        charcoal: "#1C140F",
        henna: "#5C3A21",
      },
      fontFamily: {
        display: ["var(--font-amiri)", "serif"],
        sans: ["var(--font-jost)", "system-ui", "sans-serif"],
        kufi: ["var(--font-kufi)", "serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #C9A227 0%, #E8C766 50%, #C9A227 100%)",
        "hero-radial":
          "radial-gradient(ellipse at center, rgba(122,23,18,0.35) 0%, rgba(28,20,15,0.9) 60%, #1C140F 100%)",
      },
      keyframes: {
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1.05)" },
          "50%": { transform: "translate(-2%, -1%) scale(1.1)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        drift: "drift 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
