/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#c69c7e',
          600: '#a0522d',
          700: '#8b4513',
          800: '#723610',
          900: '#5d2c0a',
        },
        accent: {
          50: '#fefdfb',
          100: '#fef7f0',
          200: '#feeee0',
          300: '#fde2c7',
          400: '#fdd4a3',
          500: '#ffdab9',
          600: '#f4a261',
          700: '#e76f51',
          800: '#d62828',
          900: '#a4161a',
        },
        blue: {
          600: '#1976D2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      }
    },
  },
  plugins: [],
}