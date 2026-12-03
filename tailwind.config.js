/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#faf7f2",
        ink: "#1f2937",
        brand: { DEFAULT: "#1e3a5f", soft: "#2c5282", tint: "#e3ebf5" },
        sun: { DEFAULT: "#f28c28", deep: "#d9771a" },
        line: "#e2dccf",
        danger: "#b3261e",
      },
      fontFamily: {
        display: ['"Lexend"', "system-ui", "sans-serif"],
        sans: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
