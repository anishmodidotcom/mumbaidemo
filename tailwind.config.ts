import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        body: "var(--body)",
        muted: "var(--muted)",
        line: "var(--line)",
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        navy: "var(--navy)",
        accent: "var(--accent)",
        "accent-tint": "var(--accent-tint)",
        success: "var(--success)",
        "success-tint": "var(--success-tint)",
        warn: "var(--warn)",
        "warn-tint": "var(--warn-tint)",
        danger: "var(--danger)",
        "danger-tint": "var(--danger-tint)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      maxWidth: {
        container: "1120px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,26,46,0.04), 0 8px 24px rgba(11,26,46,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
