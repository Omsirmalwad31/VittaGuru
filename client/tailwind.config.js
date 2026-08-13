import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        glow: '0 0 40px rgba(16, 185, 129, 0.15)',
      },
      colors: {
        primary: '#0a0e1a',
        secondary: '#111827',
        surface: '#161b2f',
        accent: '#14b8a6',
        border: 'rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
}
