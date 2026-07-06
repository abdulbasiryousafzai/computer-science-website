/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'calligraphy': ['Playfair Display', 'serif'],
      },
      colors: {
        main: "blue",
        primary: '#012169',
        secondary: '#253b80',
        tertiary: '#169bd7',
        brandBlack: '#000000',
        brandWhite: '#ffffff',
      },
      animation: {
        glow: 'glow 2s ease-in-out infinite alternate',
        rotateSlow: 'rotateSlow 4s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          from: { boxShadow: '0 0 20px #3b82f6' },
          to: { boxShadow: '0 0 30px #8b5cf6' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(3deg)' },
          '50%': { transform: 'rotate(6deg)' },
          '100%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};
