/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',
          blueHover: '#1D4ED8',
          blueLight: '#EFF6FF',
          darkBlue: '#132E63',
          navy: '#0F2347',
          yellow: '#F5B82E',
          yellowHover: '#EAB308',
          yellowLight: '#FEF9C3',
          red: '#EF233C',
          cyan: '#06B6D4',
          cyanLight: '#E0F2FE',
          purple: '#8B5CF6',
          slate: '#0F172A',
        },
        parchment: {
          50: '#FFFFFF',
          100: '#F8FAFC',
          200: '#F1F5F9',
          300: '#E2E8F0',
          400: '#CBD5E1',
          500: '#94A3B8',
        },
        charcoal: {
          950: '#0B132B',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
        },
        editorial: {
          crimson: '#2563EB',
          burgundy: '#132E63',
          crimsonLight: '#3B82F6',
          wine: '#0F2347',
          sand: '#F1F5F9',
          stone: '#E2E8F0',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif Gujarati"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Gujarati"', 'Inter', '-apple-system', 'sans-serif'],
        gujarati: ['"Noto Sans Gujarati"', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(15, 23, 42, 0.04)',
        'lift': '0 8px 24px -4px rgba(37, 99, 235, 0.12)',
        'elevated': '0 20px 40px -12px rgba(19, 46, 99, 0.12)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};
