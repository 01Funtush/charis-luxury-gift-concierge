import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          950: "#140207",
          900: "#1A030A",
          850: "#23050F",
          800: "#2A0812",
          700: "#3B0B19",
          600: "#521024",
          500: "#6C1832",
          400: "#8A2444",
        },
        gold: {
          900: "#5C4A19",
          800: "#856A25",
          700: "#AE8B31",
          600: "#C5A059",
          500: "#D4AF37",
          400: "#E5C158",
          300: "#F2D785",
          200: "#F9E7B3",
          100: "#FDFAF0",
        },
        champagne: {
          50: "#FDFBF7",
          100: "#F7F3E9",
          200: "#EFE7D5",
          300: "#E5D7BC",
          400: "#D6C39F",
        },
        obsidian: {
          950: "#070709",
          900: "#0C0C0F",
          800: "#141419",
          700: "#1E1E26",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "Outfit", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E5C158 0%, #D4AF37 50%, #C5A059 100%)",
        "wine-gradient": "linear-gradient(180deg, #1A030A 0%, #2A0812 50%, #140207 100%)",
        "radial-wine": "radial-gradient(circle at 50% 20%, #3B0B19 0%, #1A030A 70%, #0C0206 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
        "gold-glow": "radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, rgba(0, 0, 0, 0) 70%)",
      },
      boxShadow: {
        "gold-sm": "0 2px 10px rgba(212, 175, 55, 0.15)",
        "gold-md": "0 4px 20px rgba(212, 175, 55, 0.25)",
        "gold-glow": "0 0 30px rgba(229, 193, 88, 0.3)",
        "wine-card": "0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 1px rgba(212, 175, 55, 0.2)",
      },
      animation: {
        "shimmer": "shimmer 2.5s infinite linear",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
