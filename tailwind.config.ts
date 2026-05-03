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
        "lf-bg": "#0F172A",
        "lf-surface": "#1E293B",
        "lf-raised": "#334155",
        "lf-accent": "#6C63FF",
        "lf-accent-hover": "#5B54E8",
        "lf-success": "#10B981",
        "lf-warning": "#F59E0B",
        "lf-danger": "#EF4444",
        "lf-text": "#F1F5F9",
        "lf-muted": "#94A3B8",
        "lf-dim": "#64748B",
        "lf-border": "#334155",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        btn: "8px",
        card: "12px",
        modal: "16px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.4)",
      },
      spacing: {
        sidebar: "240px",
        topbar: "64px",
      },
      width: {
        sidebar: "240px",
      },
      height: {
        topbar: "64px",
      },
    },
  },
  plugins: [],
};
export default config;
