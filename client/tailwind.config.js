/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        panel: "#0f172a",
        "panel-soft": "#111d34",
        accent: "#7dd3fc",
        highlight: "#8b5cf6",
        mint: "#5eead4",
        line: "rgba(148, 163, 184, 0.16)"
      },
      fontFamily: {
        sans: ["'Sora'", "system-ui", "sans-serif"],
        display: ["'Clash Display'", "'Sora'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 30px 80px rgba(56, 189, 248, 0.14)",
        panel: "0 24px 80px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(125, 211, 252, 0.18), transparent 28%), radial-gradient(circle at top right, rgba(139, 92, 246, 0.18), transparent 26%), linear-gradient(180deg, rgba(8,17,31,1), rgba(11,18,32,1))"
      }
    }
  },
  plugins: []
};
