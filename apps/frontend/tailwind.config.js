/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // F1 Brand Colors
        f1: {
          red: '#E10600',
          'red-dark': '#B30500',
          'red-light': '#FF1E00',
          black: '#0B0B0B',
          'gray-dark': '#1A1A1A',
          'gray-medium': '#2D2D2D',
          'gray-light': '#3F3F3F',
          white: '#FFFFFF',
          'off-white': '#F5F5F5',
        },
        // Team Colors
        mercedes: '#00D2BE',
        redbull: '#0600EF',
        ferrari: '#DC0000',
        mclaren: '#FF8700',
        alpine: '#0090FF',
        astonmartin: '#006F62',
        williams: '#005AFF',
        alphatauri: '#2B4562',
        alfaromeo: '#900000',
        haas: '#FFFFFF',
        // UI Colors
        border: '#3F3F3F', // Matches f1-gray-light
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-formula)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'carbon-fiber': "url('/images/carbon-fiber.png')",
        'checkered': "url('/images/checkered-flag.svg')",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'zoom-in': 'zoomIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        zoomIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'f1-glow': '0 0 20px rgba(225, 6, 0, 0.5)',
        'f1-glow-strong': '0 0 30px rgba(225, 6, 0, 0.8)',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
