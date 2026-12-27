/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        butter: '#F7E56B',
        tomato: '#F43B2F',
        electric: '#2949F5',
        offwhite: '#F5F1E8',
        ink: '#171717',
        pickle: '#A8BD48',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        brutal: '4px 4px 0 #171717',
        'brutal-lg': '8px 8px 0 #171717',
        'brutal-white': '4px 4px 0 #F5F1E8',
      },
    },
  },
  plugins: [],
};
