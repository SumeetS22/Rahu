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
        navy: {
          DEFAULT: "#0A1F44",
          50: "#E8ECF2",
          100: "#D1D9E5",
          200: "#A3B3CB",
          300: "#758DB1",
          400: "#476797",
          500: "#0A1F44",
          600: "#081936",
          700: "#061329",
          800: "#040C1B",
          900: "#02060E",
        },
        gold: {
          DEFAULT: "#C9A227",
          50: "#FDF9E8",
          100: "#FAF3D1",
          200: "#F5E7A3",
          300: "#F0DB75",
          400: "#EBCF47",
          500: "#C9A227",
          600: "#A18220",
          700: "#796118",
          800: "#514110",
          900: "#292008",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        premium: "0 25px 50px -12px rgba(10, 31, 68, 0.15)",
        "premium-lg": "0 35px 60px -15px rgba(10, 31, 68, 0.2)",
        gold: "0 4px 14px 0 rgba(201, 162, 39, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
