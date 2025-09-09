import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#065f46",
          light: "#10b981",
          dark: "#064e3b"
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
