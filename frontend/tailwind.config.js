/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        'cream-dark': '#F2EBE0',
        peach: '#F5E6D3',
        brown: {
          50: '#FDF8F3',
          100: '#F5EBE0',
          200: '#E8D5C0',
          300: '#D4B896',
          400: '#C49A6C',
          500: '#A67C52',
          600: '#7A5230',
          700: '#5C3A1E',
          800: '#3D2610',
          900: '#1E1208',
        },
        gold: '#C9A84C',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-cormorant)', 'serif'],
      },
    },
  },
  plugins: [],
};
