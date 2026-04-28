import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './store/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", 'Georgia', 'serif'],
        body:    ["'Jost'", 'sans-serif'],
        sans:    ["'Jost'", 'sans-serif'],
      },
      colors: {
        primary:    '#C4714A',
        secondary:  '#8A9E80',
        accent:     '#C9943A',
        terracotta: '#C4714A',
        sage:       '#8A9E80',
        beige: {
          50:  '#FDFAF5',
          100: '#F7F0E3',
          200: '#EDE0C8',
          300: '#DFC9A5',
          400: '#CBB07E',
        },
        brown: {
          700: '#5C3D2E',
          800: '#3E2723',
          900: '#2A1A12',
        },
      },
      animation: {
        breathe:      'breathe 5s ease-in-out infinite',
        float:        'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.04)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;