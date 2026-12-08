import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'var(--bg-obsidian)',
        graphite: 'var(--bg-graphite)',
        navy: 'var(--brand-navy)',
        tech: 'var(--brand-tech)',
        ivory: 'var(--text-primary)',
        slatex: 'var(--text-secondary)',
        champagne: 'var(--accent-champagne)',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.16em',
        widecode: '0.2em',
      },
    },
  },
  plugins: [],
};

export default config;
