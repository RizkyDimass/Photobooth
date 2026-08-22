/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FDF3F7',
          100: '#FBE8EF',
          200: '#F4C7D7', // Primary Soft Blush Pink
          300: '#E8A3BB',
          400: '#D99AAA', // Secondary Dusty Rose
          500: '#B96F83', // Accent Muted Rose
          600: '#9B5165',
          700: '#7B3D4F',
          800: '#542B38', // Text Deep Burgundy
          900: '#3D1C27',
        },
        ivory: '#FFF9F5', // Background Warm Ivory
        burgundy: '#542B38',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'coquette': '0 4px 20px -2px rgba(84, 43, 56, 0.08), 0 2px 6px -1px rgba(244, 199, 215, 0.2)',
        'coquette-lg': '0 12px 30px -4px rgba(84, 43, 56, 0.12), 0 4px 12px -2px rgba(217, 154, 170, 0.25)',
        'photo-strip': '0 10px 25px -5px rgba(84, 43, 56, 0.15), 0 8px 10px -6px rgba(84, 43, 56, 0.1)',
      },
      animation: {
        'shutter': 'flash 0.3s ease-out',
        'float-slow': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2s infinite',
      },
      keyframes: {
        flash: {
          '0%': { opacity: '0.9', backgroundColor: '#ffffff' },
          '100%': { opacity: '0', backgroundColor: 'transparent' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        }
      }
    },
  },
  plugins: [],
}
