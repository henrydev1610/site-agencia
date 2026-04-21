import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#111111",
        paper: "#F5F5F0",
        sage: "#7E9E88",
        rose: "#E889A3",
        steel: "#6D95BC",
        clay: "#B6957E"
      },
      letterSpacing: {
        tighterx: "-0.04em"
      },
      transitionTimingFunction: {
        brutal: "cubic-bezier(0.2, 0.9, 0.2, 1)"
      }
    }
  },
  plugins: []
};

export default config;
