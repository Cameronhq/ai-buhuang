import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FDFBF7',
          surface: '#FFFFFF',
          elevated: '#F5F2EB',
          inverted: '#2D2A24',
          text: '#2D2A24',
          'text-secondary': '#5A564E',
          'text-tertiary': '#8C8578',
          'text-muted': '#B8B1A6',
          'text-placeholder': '#CAC4B9',
          border: '#EDE9E0',
          'border-subtle': '#F0EDE6',
          'border-active': '#2D2A24',
          accent: '#E8A87C',
          success: '#5A9A5E',
          'success-bg': '#F5FAF5',
          danger: '#C75B3A',
          'danger-bg': '#FFF8F5',
          info: '#9BB0D4',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Noto Sans SC', 'serif'],
        sans: ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        modalIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        slideUp: 'slideUp 0.4s ease-out',
        spin: 'spin 1s linear infinite',
        blink: 'blink 1s step-end infinite',
        modalIn: 'modalIn 0.2s ease-out',
        scroll: 'scroll 30s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
