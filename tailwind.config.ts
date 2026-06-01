import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050d1a",
          900: "#0a1628",
          800: "#0f2040",
          700: "#142a55",
          600: "#1a3a6b",
          500: "#1e4a85",
          400: "#2a5fa0",
          300: "#3b72b8",
          200: "#6096cf",
          100: "#bfd4ed",
        },
        gold: {
          DEFAULT: "#C9960C",
          900: "#4a2b00",
          800: "#7a4d00",
          700: "#8b6914",
          600: "#a07820",
          500: "#c9960c",
          400: "#e5aa0e",
          300: "#f5c842",
          200: "#fad96b",
          100: "#fef3c7",
        },
        cream: "#F9F4E8",
        "church-green": "#2A6B3A",
        // Role colors
        role: {
          youth:      "#DC2626",
          mothers:    "#DB2777",
          fathers:    "#1D4ED8",
          workers:    "#047857",
          children:   "#D97706",
          executives: "#7C3AED",
          admin:      "#0A1628",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        gold: "0 4px 24px rgba(201,150,12,0.25)",
        navy: "0 4px 24px rgba(10,22,40,0.30)",
        "gold-lg": "0 8px 40px rgba(201,150,12,0.35)",
        glass: "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.1)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "fade-in-up":  "fadeInUp 0.5s ease both",
        "fade-in":     "fadeIn 0.4s ease both",
        "slide-left":  "slideInLeft 0.5s ease both",
        "slide-right": "slideInRight 0.5s ease both",
        "scale-in":    "scaleIn 0.3s ease both",
        "pulse-gold":  "pulseGold 2s ease-in-out infinite",
        "float":       "float 3s ease-in-out infinite",
        "shimmer":     "shimmer 1.5s ease-in-out infinite",
        "spin-slow":   "spin 3s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-24px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(24px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,150,12,0.4)" },
          "50%":      { boxShadow: "0 0 0 8px rgba(201,150,12,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to:   { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #050d1a 0%, #0a1628 40%, #0f2040 70%, #1a2a4a 100%)",
        "gold-gradient": "linear-gradient(135deg, #C9960C, #F5C842)",
        "navy-gradient": "linear-gradient(160deg, #0a1628 0%, #0f2040 100%)",
        "card-shine": "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
