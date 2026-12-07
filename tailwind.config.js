/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          primary: '#14532D',
          secondary: '#166534',
          accent: '#F59E0B',
          'light-green': '#DCFCE7',
          bg: '#F8FAFC',
          text: '#0F172A',
          muted: '#64748B',
          border: '#E2E8F0',
          navy: '#14532D',
          blue: '#166534',
          'blue-light': '#DCFCE7',
          green: '#166534',
          'green-light': '#DCFCE7',
          warning: '#F59E0B',
          danger: '#DC2626',
          success: '#16A34A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
