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
        bg: "#0a0a0a",
        "bg-card": "#111111",
        "bg-card-hover": "#161616",
        crimson: {
          DEFAULT: "#8B0000",
          light: "#A80000",
          dark: "#6B0000",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C94A",
          dim: "#B8943C",
          muted: "rgba(212,175,55,0.15)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-crimson-gold":
          "linear-gradient(135deg, #8B0000 0%, #D4AF37 100%)",
        "gradient-gold-crimson":
          "linear-gradient(135deg, #D4AF37 0%, #8B0000 100%)",
        "gradient-radial-gold":
          "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.1)",
        "gold-sm": "0 0 10px rgba(212,175,55,0.2)",
        crimson: "0 0 20px rgba(139,0,0,0.4)",
        "card-hover":
          "0 0 0 1px rgba(212,175,55,0.5), 0 8px 32px rgba(212,175,55,0.1)",
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 10px rgba(212,175,55,0.3)" },
          "50%": { boxShadow: "0 0 25px rgba(212,175,55,0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
