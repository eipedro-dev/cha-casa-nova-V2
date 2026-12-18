/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#faf8f4",
        blush: "#f6eef0",
        ink: "#563b4c",
        brand: {
          DEFAULT: "#ae3156",
          dark: "#8f2646",
        },
        muted: "#8c7d83",
        line: "#e5dce0",
      },
      fontFamily: {
        script: ["Allura", "cursive"],
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
