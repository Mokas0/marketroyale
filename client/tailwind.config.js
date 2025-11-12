/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'card-red': '#dc2626',
        'card-black': '#1f2937',
        'joker-common': '#9ca3af',
        'joker-rare': '#3b82f6',
        'joker-epic': '#a855f7',
        'joker-legendary': '#f59e0b',
        'joker-mythic': '#ef4444',
      },
    },
  },
  plugins: [],
}

