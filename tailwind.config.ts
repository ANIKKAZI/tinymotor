import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "TinyMotor-bg": "#FFFFFF",
        "TinyMotor-secondary": "#F7F7F7",
        "TinyMotor-text": "#171717",
        "TinyMotor-secondary-text": "#737373",
        "TinyMotor-border": "#EAEAEA",
        "TinyMotor-accent": "#E53935",
      },
      fontFamily: {
        "sans": ["Inter", "system-ui", "sans-serif"],
        "geometric": ["Manrope", "DM Sans", "sans-serif"],
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },
    },
  },
  plugins: [],
};
export default config;

