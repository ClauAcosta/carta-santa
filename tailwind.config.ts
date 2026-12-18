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
        festive: {
          red: "#C41E3A",
          darkred: "#8B0000",
          green: "#1B4D3E",
          darkgreen: "#0F2E25",
          gold: "#D4AF37",
          cream: "#FAF7EE",
          parchment: "#F4ECD8",
          snow: "#F8FAFC",
          ink: "#2D1B1B",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
