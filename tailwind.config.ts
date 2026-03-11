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
        dark: {
          DEFAULT: "#0a0a0a",
          50: "#fafafa",
          100: "#e5e5e5",
          200: "#a3a3a3",
          300: "#737373",
          400: "#525252",
          500: "#262626",
          600: "#171717",
          700: "#0f0f0f",
          800: "#0a0a0a",
          900: "#050505",
        },
        gold: {
          DEFAULT: "#FFD700",
          50: "#FFFBEB",
          100: "#FFF3C4",
          200: "#FFE999",
          300: "#FFDF6D",
          400: "#FFD700",
          500: "#C9A227",
          600: "#A18220",
          700: "#796118",
          800: "#514110",
          900: "#292008",
        },
        teal: {
          DEFAULT: "#06B6D4",
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
          800: "#155E75",
          900: "#164E63",
        },
        purple: {
          DEFAULT: "#8B5CF6",
          50: "#FAF5FF",
          100: "#F3E8FF",
          200: "#E9D5FF",
          300: "#D8B4FE",
          400: "#C084FC",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 1.13s ease-out forwards",
        "slide-up": "slideUp 1.13s ease-out forwards",
        "float": "float 11.3s ease-in-out infinite",
        "glow": "glow 3.7s ease-in-out infinite alternate",
        "shimmer": "shimmer 3.7s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3.7s ease-in-out infinite",
        "gradient-shift": "gradientShift 15s ease infinite",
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
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { opacity: "0.5" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        premium: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
        "premium-lg": "0 35px 60px -15px rgba(0, 0, 0, 0.5)",
        gold: "0 4px 24px 0 rgba(255, 215, 0, 0.3)",
        "gold-glow": "0 0 40px rgba(255, 215, 0, 0.2)",
        teal: "0 4px 24px 0 rgba(6, 182, 212, 0.3)",
        purple: "0 4px 24px 0 rgba(139, 92, 246, 0.3)",
      },
      dropShadow: {
        "gold-glow": "0 0 30px rgba(255, 215, 0, 0.3)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-mesh": "linear-gradient(135deg, #0a0a0a 0%, #171717 50%, #0f0f0f 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
