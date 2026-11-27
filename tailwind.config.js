/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4f6f1",
        ink: "#1b1f1c",
        forest: { DEFAULT: "#12372a", soft: "#1f5a43", tint: "#dfe9e1" },
        butter: { DEFAULT: "#f1c84b", deep: "#e3b62f" },
        line: "#d5dccf",
        danger: "#b3261e",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
