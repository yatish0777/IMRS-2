import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#060f0c',
        panel: '#0c1815',
        'panel-raised': '#101f1b',
        line: '#1c332c',
        neon: '#3df2a0',
        'neon-dim': '#2a8f66',
        cyan: '#3fd4f2',
        ink: '#e9f5ef',
        muted: '#7c9c90',
        alert: '#ff6b6b',
      },
      fontFamily: {
        display: ['var(--font-mono)', 'monospace'],
        body: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
