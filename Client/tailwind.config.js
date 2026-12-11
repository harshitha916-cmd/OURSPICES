/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#F57C00',
          600: '#EF6C00',
          700: '#E65100',
        },
        turmeric: {
          50: '#FFFDE7',
          100: '#FFF9C4',
          300: '#FFF176',
          400: '#FDD835',
          500: '#FBC02D',
          600: '#F9A825',
        },
        spice: {
          50: '#FFF5F5',
          100: '#FFE3E3',
          500: '#B71C1C',
          600: '#A31515',
          700: '#8E1414',
        },
        cream: {
          DEFAULT: '#FFF8E1',
          dark: '#FFF0C2',
          light: '#FFFDF5',
        },
        cocoa: {
          50: '#F7F1EC',
          100: '#EFE4DA',
          300: '#B08968',
          500: '#795548',
          600: '#5D4037',
          700: '#4E342E',
          800: '#3E2723',
          900: '#2E1A16',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(62, 39, 35, 0.10)',
        lift: '0 18px 44px -12px rgba(62, 39, 35, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-12px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'toast-in': 'toast-in 0.25s ease-out both',
        'scale-in': 'scale-in 0.2s ease-out both',
      },
    },
  },
  plugins: [],
};
