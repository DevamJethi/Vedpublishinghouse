/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FAF8F5',
          100: '#F5F1E9',
          200: '#ECE6DA',
          300: '#DDD4C4',
          400: '#C8BCA6',
          500: '#A99B83',
        },
        charcoal: {
          950: '#0F0E0D',
          900: '#171513',
          800: '#262320',
          700: '#3D3833',
          600: '#5C554D',
          500: '#7D746B',
          400: '#A1978C',
        },
        editorial: {
          crimson: '#782333',
          burgundy: '#5B1624',
          crimsonLight: '#8F2E40',
          wine: '#48101C',
          sand: '#EAE4D9',
          stone: '#DFD8CC',
          border: '#E2DBD0',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(23, 21, 19, 0.04)',
        'lift': '0 4px 20px -2px rgba(23, 21, 19, 0.08)',
        'elevated': '0 12px 32px -4px rgba(23, 21, 19, 0.08)',
      },
    },
  },
  plugins: [],
}
