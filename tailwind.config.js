/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        condensed: ['"Bebas Neue"', '"Oswald"', 'Impact', 'sans-serif'],
        display: ['"Oswald"', '"Bebas Neue"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#050505',
        crimson: '#D20A20',
      },
    },
  },
  plugins: [],
};
