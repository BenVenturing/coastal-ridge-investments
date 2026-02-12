import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1a21",
        mist: "#f5f7f9",
        sand: "#efe9de",
        ocean: "#0f5b6b",
        seafoam: "#8ec9c0",
        slate: "#324b57",
        gold: "#c5a35a"
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px -40px rgba(11, 26, 33, 0.6)",
        lift: "0 20px 50px -30px rgba(15, 91, 107, 0.5)"
      }
    }
  },
  plugins: []
};

export default config;
