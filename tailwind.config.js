/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#0E0E11',
        primary: '#7B2CBF',
        accent: '#B891F9',
      },
      boxShadow: {
        glow: '0 0 20px rgba(123, 44, 191, 0.35)',
      },
    },
  },
  plugins: [],
};
