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
        oxford: {
          50: "#eef3f9",
          100: "#d5e0ef",
          200: "#adc3e0",
          300: "#7e9ec9",
          400: "#4f77ae",
          500: "#2b548b",
          600: "#193c6d",
          700: "#0d2b55",
          800: "#002147",
          900: "#001633",
          950: "#000d1f",
        },
        crimson: {
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
        },
      },
    },
  },
  plugins: [],
};

export default config;
