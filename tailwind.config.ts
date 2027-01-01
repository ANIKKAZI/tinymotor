import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "rematch-bg": "#FFFFFF",
        "rematch-secondary": "#F7F7F7",
        "rematch-text": "#171717",
        "rematch-secondary-text": "#737373",
        "rematch-border": "#EAEAEA",
        "rematch-accent": "#E53935",
      },
      fontFamily: {
        "sans": ["Inter", "system-ui", "sans-serif"],
        "geometric": ["Manrope", "DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
