/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        muted: "#64748B",
        panel: "#FFFFFF",
        line: "#E2E8F0",
        brand: "#1D4ED8",
        cyan: "#0891B2",
        good: "#059669",
        warn: "#D97706",
        bad: "#DC2626",
      },
      boxShadow: {
        soft: "0 12px 32px rgba(15, 23, 42, 0.08)",
        lift: "0 18px 45px rgba(15, 23, 42, 0.12)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Microsoft YaHei",
          "PingFang SC",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
