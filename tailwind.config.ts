import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lumiere: {
          bg: '#f5f4f0',
          card: '#ffffff',
          text: '#1a1a18',
          muted: '#6b6b67',
          faint: '#9a9a95',
          gold: '#c9a96e',
          rose: '#d4748a',
          silver: '#f0f0f0',
          black: '#1a1a1a',
          cream: '#e8d5a3',
          blue: '#a0c4f0',
        },
        badge: {
          new: '#0a0a0f',
          sale: '#FCEBEB',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      borderWidth: {
        '0.5': '0.5px',
      },
      fontSize: {
        xs: ['10px'],
        sm: ['11px'],
        base: ['12px'],
        lg: ['13px'],
      },
      borderRadius: {
        '8': '8px',
        '12': '12px',
        '20': '20px',
      },
    },
  },
  plugins: [],
};
export default config;

