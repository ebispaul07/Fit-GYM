/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0F19",
        surface: "#131A2A",
        gym: "#F97316",
        pool: "#06B6D4",
        pass: "#10B981",
      },
    },
  },
  // Bootstrap already provides the .container grid class, so Tailwind's version is switched off
  corePlugins: {
    container: false,
  },
  plugins: [],
};
