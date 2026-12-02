import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { brand: { red: 'var(--brand-red)', ink: 'var(--brand-ink)' } }, fontFamily: { sans: ['var(--font-inter)', 'Arial', 'sans-serif'] } } },
  plugins: []
};
export default config;
