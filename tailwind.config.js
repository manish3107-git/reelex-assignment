/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2F80ED",
        bg: "#F5F6FA",
      },
    },
  },
  plugins: [],
}