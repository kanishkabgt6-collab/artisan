/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        heritage: {
          ivory: '#FAF8F5',
          terracotta: '#C85A32',
          green: '#2C5E43',
          saffron: '#E08E2D',
          beige: '#F2ECE4',
          brown: '#8C6239',
          dark: '#2B231D',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 8px 30px rgb(0 0 0 / 0.04)',
        'premium-hover': '0 12px 40px rgb(0 0 0 / 0.08)',
      }
    },
  },
  plugins: [],
}
