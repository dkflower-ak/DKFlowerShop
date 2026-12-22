import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1240px' } },
    extend: {
      colors: {
        brand: { DEFAULT: '#9B1B30', dark: '#7A1325', light: '#D33F5A' },
        blush: { DEFAULT: '#FDF4F6', 100: '#FCE8EC', 200: '#F7D4DC' },
        ink: '#2B1B1F',
        muted: '#6E5E62',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: { card: '0 6px 24px -10px rgba(155,27,48,.22)' },
    },
  },
  plugins: [],
} satisfies Config;
