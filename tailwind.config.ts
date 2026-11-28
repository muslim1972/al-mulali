import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        heritage: {
          50: "#faf6f0",
          100: "#f3ebdd",
          200: "#e6d5ba",
          300: "#d6ba90",
          400: "#c79e66",
          500: "#b58242",
          600: "#9b6833",
          700: "#7c502b",
          800: "#654127",
          900: "#533623",
          950: "#2d1a10",
        },
        royal: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#b9ddfe",
          300: "#7cc2fd",
          400: "#36a2fa",
          500: "#0c86eb",
          600: "#026ac9",
          700: "#0354a2",
          800: "#074885",
          900: "#0c3c6f",
          950: "#08264a",
        },
      },
      fontFamily: {
        arabic: ["Cairo", "Tajawal", "Segoe UI", "sans-serif"],
        amiri: ["Amiri", "Traditional Arabic", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
