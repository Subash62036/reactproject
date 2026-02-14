/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'royal': {
          '50': '#f5f1fa',
          '100': '#ebe3f5',
          '200': '#d6c7eb',
          '300': '#b89dd6',
          '400': '#9b6fc5',
          '500': '#7e4ab3',
          '600': '#5B2D8B',
          '700': '#52267d',
          '800': '#3e1d5e',
          '900': '#2F2A72',
        },
        'charcoal': '#2E2E2E',
        'soft-gray': '#F5F6FA',
        'muted': '#6B7280',
        'gold': '#C9A24D',
      },
    },
  },
  plugins: [],
};
