import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "hh-off-white": "#f9f9f9",
        "hh-charcoal": "#333333",
        "hh-purple": "#673ab7",
        "hh-gold": "#FFD700"
      },
      fontFamily: {
        serif: ["var(--font-playfair)"],
        sans: ["var(--font-lato)"]
      },
      boxShadow: {
        "glow-gold": "0 0 25px rgba(255, 215, 0, 0.35)",
        "glow-purple": "0 0 25px rgba(103, 58, 183, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
