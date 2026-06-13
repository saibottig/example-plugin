import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#111118',
        'surface-hover': '#161622',
        accent: '#3b82f6',
        'accent-hover': '#2563eb',
        'accent-muted': 'rgba(59,130,246,0.08)',
        'accent-ring': 'rgba(59,130,246,0.2)',
        available: '#22c55e',
        'card-border': '#1e1e2e',
        'card-border-hover': '#2a2a3e',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse at top center, #0f1629 0%, #0a0a0f 65%)',
      },
    },
  },
  plugins: [],
};

export default config;
