/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        black:   '#080808',
        surface: '#141414',
        lime:    '#8DC63F',
        snow:    '#F5F5F5',
      },
    },
  },
  plugins: [],
}
