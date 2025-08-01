/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vanilla: {
          50: '#FEF7E7',
          100: '#FDECC8',
          200: '#FBD392',
          300: '#F8B95C',
          400: '#F59E26',
          500: '#F2840C',
          600: '#D16A08',
          700: '#B05005',
          800: '#8F3B02',
          900: '#6E2A01',
        },
        gold: {
          50: '#FEFBF0',
          100: '#FCF4D9',
          200: '#F7E7B4',
          300: '#F2D98F',
          400: '#EDCB6A',
          500: '#E8BE45',
          600: '#C9A33D',
          700: '#AA8834',
          800: '#8B6D2B',
          900: '#6C5222',
        },
        blush: {
          50: '#FDF7F8',
          100: '#F8E8E8',
          200: '#F0D1D1',
          300: '#E8BABA',
          400: '#E0A3A3',
          500: '#D88C8C',
          600: '#C47575',
          700: '#B05E5E',
          800: '#9C4747',
          900: '#883030',
        },
        charcoal: {
          50: '#F7F7F7',
          100: '#E6E6E6',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4D4D4D',
          800: '#333333',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};