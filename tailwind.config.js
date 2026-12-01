/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        blue: {
          DEFAULT: "var(--blue)",
          contrast: "var(--blue-contrast)",
        },
        teal: "var(--teal)",
        soft: "var(--soft-surface)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        "badge-live": {
          "0%": { transform: "scale(.65)", opacity: ".9" },
          "75%, 100%": { transform: "scale(1.55)", opacity: "0" },
        },
        "chat-open": {
          from: { opacity: "0", transform: "translateY(10px) scale(.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "chat-bounce": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: ".45" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "badge-live": "badge-live 1.8s ease-out infinite",
        "chat-open": "chat-open .18s ease-out",
        "chat-bounce": "chat-bounce 1s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
