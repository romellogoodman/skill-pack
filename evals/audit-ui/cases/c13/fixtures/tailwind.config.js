/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#6366f1",
          600: "#4f46e5",
        },
        accent: "#8b5cf6",
        ink: "#18181b",
        clay: "#f4f4f5",
      },
      backgroundImage: {
        "hero-glow": "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
      },
      boxShadow: {
        halo: "0 10px 30px -8px rgba(99, 102, 241, 0.55)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.8)", opacity: "0.35" },
        },
      },
      animation: {
        breathe: "breathe 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
