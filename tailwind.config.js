/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: '#0f0f12',
        card: '#18181d',
        'card-hover': '#1f1f25',
        border: '#24242c',
        'border-strong': '#2e2e38',
        text: '#f2f2f3',
        'text-dim': '#a1a1aa',
        'text-faint': '#71717a',
      },
    },
  },
  plugins: [],
};