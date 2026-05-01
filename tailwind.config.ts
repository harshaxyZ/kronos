import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        surface: "#F5F4F2",
        border: "#E8E7E5",
        "text-primary": "#111111",
        "text-secondary": "#555555",
        "text-muted": "#999999",
        black: "#111111",
        gold: "#B8963E",
      },
      fontFamily: {
        display: ["var(--font-tenor)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
