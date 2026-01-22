/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#1f2933',
        'primary-gray': '#6b7280',
        'bg-light': '#f9fafb',
        accent: '#c2a66d',
        'accent-dark': '#7c8a6a',
      },
      fontFamily: {
        heading: ['Roboto', 'sans-serif'], // nagłówki
        body: ['Roboto', 'sans-serif'],    // tekst
      },
    },
  },
  plugins: [],
};
