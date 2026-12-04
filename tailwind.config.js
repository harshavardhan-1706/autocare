/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#202126',
          secondary: '#292B32',
          card: '#17191D',
          border: '#393B42',
          surface: '#1c1e23',
          elevated: '#24262c',
        },
        lime: {
          accent: '#C7F36B',
          glow: 'rgba(199, 243, 107, 0.25)',
          muted: '#a8d44e',
          dark: '#1c2e10'
        },
        automotive: {
          textPrimary: '#F5F5F5',
          textSecondary: '#A5A6AC',
          muted: '#6f7178'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'lime-glow': '0 0 25px -5px rgba(199, 243, 107, 0.35)',
        'lime-glow-lg': '0 0 50px -10px rgba(199, 243, 107, 0.45)',
        'cockpit': '0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'panel': '0 10px 30px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.05)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
