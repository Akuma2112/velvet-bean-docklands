import type { Config } from 'tailwindcss'

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    fontFamily: {
      serif: ['var(--font-cormorant)', 'serif'],
      sans: ['var(--font-dm-sans)', 'sans-serif'],
      mono: ['var(--font-space-mono)', 'monospace'],
    },
    extend: {
      colors: {
        cream: '#f5f0e8',
        espresso: '#2c1a0e',
        gold: '#c8813a',
        velvet: '#6b2d6b',
        velvetLight: '#7b3f8c',
        latte: '#e8ddd0',
        textMain: '#1a1008',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200, 129, 58, 0.4)' },
          '50%': { boxShadow: '0 0 20px 10px rgba(200, 129, 58, 0.2)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
