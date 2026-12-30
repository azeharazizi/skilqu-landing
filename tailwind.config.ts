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
          DEFAULT: "#101B35",
          deep: "#0B1326",
          midnight: "#172747",
          slate: "#0F172A",
        },
        warm: {
          white: "#FAFAF7",
          surface: "#F1F3F6",
        },
        amber: {
          DEFAULT: "#F59E0B",
          hover: "#D97706",
          light: "#FEF3C7",
          subtle: "#FFFBEB",
        },
        emerald: {
          DEFAULT: "#10B981",
          hover: "#059669",
          light: "#D1FAE5",
          subtle: "#ECFDF5",
        },
        charcoal: "#172033",
        slate: {
          muted: "#64748B",
          subtle: "#94A3B8",
        },
      },
      fontFamily: {
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        "premium": "0 10px 30px -5px rgba(16, 27, 53, 0.05), 0 20px 40px -10px rgba(16, 27, 53, 0.08)",
        "premium-hover": "0 20px 40px -10px rgba(16, 27, 53, 0.12), 0 30px 60px -15px rgba(16, 27, 53, 0.1)",
        "glow-emerald": "0 10px 25px -5px rgba(16, 185, 129, 0.4)",
        "glow-amber": "0 10px 25px -5px rgba(245, 158, 11, 0.35)",
        "glow-card": "0 0 40px -10px rgba(16, 185, 129, 0.15)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
