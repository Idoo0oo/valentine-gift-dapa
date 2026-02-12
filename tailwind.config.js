/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: "rgba(255, 255, 255, 0.25)",
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          900: '#4a3b36',
        }
      },
    },
  },
  plugins: [],
}