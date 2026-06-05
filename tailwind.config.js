/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          surface: "#FAFAF8",
          primary: "#1A1A1A",
          accent: "#C9A96E",
          border: "#EEEBE6",
          text: {
            primary: "#1A1A1A",
            secondary: "#6B6B6B",
            light: "#AAAAAA",
          },
          success: "#16A34A",
          warning: "#D97706",
          danger: "#DC2626",
        }
      },
      fontFamily: {
        headings: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0,0,0,0.07)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        'card': '16px',
        'button': '8px',
        'image': '12px',
      }
    },
  },
  plugins: [],
}
