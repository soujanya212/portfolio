import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080808',
        obsidian: '#111111',
        surface: '#151515',
        surfaceHover: '#1B1B1B',
        ink: '#F5F5F5',
        muted: '#A1A1AA',
        dim: '#71717A',
        hairline: '#292929',
        silver: '#E4E4E7',
        lavender: '#B2AED8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
