/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      spacing: {
        4.5: "1.125rem",
      },
      colors: {
        primary: {
          DEFAULT: "#3B82F6",
          light: "#60A5FA",
          dark: "#2563EB",
        },
        accent: {
          purple: "#8B5CF6",
          green: "#22C55E",
        },
      },
    },
  },
  plugins: [],
};
