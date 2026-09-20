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
        accent: {
          DEFAULT: '#22c52e',
          light: '#4ade80',
          dark: '#1b9e25',
          glow: 'rgba(34, 197, 46, 0.25)',
        },
        emerald: {
          50: 'rgba(34, 197, 46, 0.08)',
          100: 'rgba(34, 197, 46, 0.15)',
          200: 'rgba(34, 197, 46, 0.25)',
          300: '#4ade80',
          400: '#34d399',
          500: '#22c52e',
          600: '#22c52e',
          700: '#1b9e25',
          800: '#158020',
          900: '#11661a',
          950: '#0a3d0f',
        },
        green: {
          50: 'rgba(34, 197, 46, 0.08)',
          100: 'rgba(34, 197, 46, 0.15)',
          200: 'rgba(34, 197, 46, 0.25)',
          300: '#4ade80',
          400: '#34d399',
          500: '#22c52e',
          600: '#22c52e',
          700: '#1b9e25',
          800: '#158020',
          900: '#11661a',
          950: '#0a3d0f',
        },
        main: {
          DEFAULT: '#ffffff',
          alt: '#f5f5f7',
          surface: '#ffffff',
          'surface-hover': '#f0f0f2',
          elevated: '#ffffff',
          border: 'rgba(0, 0, 0, 0.08)',
          'border-subtle': 'rgba(0, 0, 0, 0.05)',
        },
        brand: {
          DEFAULT: '#1e1e1e',
          dark: '#000000',
          light: 'rgba(30, 30, 30, 0.06)',
          cyan: '#424245',
        },
        apple: {
          black: '#1e1e1e',
          gray: '#6e6e73',
          gray2: '#86868b',
          white: '#ffffff',
          border: 'rgba(0, 0, 0, 0.08)',
          'border-subtle': 'rgba(0, 0, 0, 0.05)',
        },
      },
      boxShadow: {
        'apple-sm': '0 1px 3px rgba(0,0,0,0.06)',
        'apple': '0 4px 20px rgba(0,0,0,0.06)',
        'apple-lg': '0 12px 32px rgba(0,0,0,0.08)',
        'apple-xl': '0 20px 60px rgba(0,0,0,0.12)',
        'brand': '0 4px 20px rgba(30, 30, 30, 0.15)',
        'brand-lg': '0 6px 28px rgba(30, 30, 30, 0.25)',
        'accent': '0 8px 28px #22c52e',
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
