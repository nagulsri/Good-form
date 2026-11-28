/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17221e',
        paper: '#f4f1e9',
        moss: '#63735c',
        lime: '#dce86b',
        clay: '#c98461',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
