/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark (hero)
        evliqMain: '#3dbe6c',
        evliqMainHover: '#2fa85a',
        evliqBackground: '#0a0f0d',
        evliqSurface: '#141a16',
        evliqSurface2: '#1c2420',
        evliqTextPrimary: '#e8eae9',
        evliqTextSecondary: '#8a9690',
        evliqAccentGlow: '#3dbe6c22',
        evliqTerminalGray: '#5c6a64',
        // Light (sections below hero)
        lBg: '#ffffff',
        lBgAlt: '#f5f7f5',
        lBorder: '#e4e9e6',
        lText: '#0f1a13',
        lTextMuted: '#5a6b62',
        lSurface: '#eef2ef',
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px #3dbe6c33' },
          '50%': { boxShadow: '0 0 40px #3dbe6c55' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
