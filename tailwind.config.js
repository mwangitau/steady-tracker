/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0F1B1E",
        surface: "#16262A",
        surface2: "#1D2E32",
        border: "#2A3E42",
        ink: "#F2EFE9",
        dim: "#9FB3B6",
        amber: "#E8B04B",
        teal: "#4FD1C5",
        coral: "#C9584A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["IBM Plex Sans", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
