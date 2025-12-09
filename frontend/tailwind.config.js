/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'premium-gold': '#D4AF37',
        'premium-dark': '#1a1a1a',
        'premium-gray': '#2d2d2d',
      },
      fontFamily: {
        'premium': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

