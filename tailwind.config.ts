import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        royal: "#2563EB",
        purple: "#7C3AED",
        muted: "#6B7280",
        surface: "#F8FAFC",
        line: "#E5E7EB",
        success: "#16A34A",
        warning: "#F97316"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
