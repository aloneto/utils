/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#C9A227",
          black: "#0A0A0A",
          white: "#FFFFFF",
          gray: "#F5F5F5",
        },
      },
    },
  },
  plugins: [],
};
