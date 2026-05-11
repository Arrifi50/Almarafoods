import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          dark: '#2D4218',
          DEFAULT: '#4A6B28',
          light: '#6B8F3A',
        },
        cream: {
          DEFAULT: '#F7F2EA',
          dark: '#EDE6D8',
        },
        gold: {
          DEFAULT: '#9B8B5C',
          light: '#C4A96A',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          mid: '#444444',
          light: '#777777',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(45, 66, 24, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
