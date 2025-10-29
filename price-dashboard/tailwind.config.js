/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        halfordsOrange: '#ff6600',
        halfordsDark: '#222222',
      },
    },
  },
  plugins: [],
};
