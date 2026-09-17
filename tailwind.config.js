/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'SF Pro Text', 'sans-serif'],
      },
      colors: {
        main: {
          DEFAULT: '#1e1e1e',
          alt: '#18181a',
          surface: '#252528',
          'surface-hover': '#2f2f34',
          elevated: '#2d2d32',
          border: 'rgba(255, 255, 255, 0.12)',
          'border-subtle': 'rgba(255, 255, 255, 0.08)',
        },
        brand: {
          DEFAULT: '#22c55e',
          dark: '#16a34a',
          light: 'rgba(34, 197, 94, 0.12)',
          cyan: '#38bdf8',
        },
        apple: {
          black: '#f8fafc',
          gray: '#a1a1aa',
          gray2: '#71717a',
          white: '#18181a',
          border: 'rgba(255, 255, 255, 0.12)',
          'border-subtle': 'rgba(255, 255, 255, 0.08)',
        },
      },
      boxShadow: {
        'apple-sm': '0 1px 3px rgba(0,0,0,0.3)',
        'apple': '0 4px 20px rgba(0,0,0,0.4)',
        'apple-lg': '0 8px 32px rgba(0,0,0,0.5)',
        'apple-xl': '0 20px 60px rgba(0,0,0,0.6)',
        'brand': '0 4px 20px rgba(34, 197, 94, 0.25)',
        'brand-lg': '0 6px 28px rgba(34, 197, 94, 0.35)',
      },
      borderRadius: {
        'apple': '14px',
        'apple-lg': '20px',
        'apple-xl': '28px',
        'apple-2xl': '40px',
        'pill': '980px',
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease both',
        'scale-in': 'scale-in 0.5s ease both',
        'float': 'float 5s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'ticker': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
