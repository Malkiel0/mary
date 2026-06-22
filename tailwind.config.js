/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nude: {
          50: '#faf8f7',
          100: '#f5f1ee',
          200: '#ebe3dd',
          300: '#ddd0c7',
          400: '#c9b5a7',
          500: '#b89b87',
        },
        romantic: {
          pink: '#ffc9d0',
          rose: '#ffb3c1',
          blush: '#ffa8b8',
          beige: '#f5e6d3',
          cream: '#fff8f0',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        script: ['Dancing Script', 'cursive'],
        elegant: ['Playfair Display', 'serif'],
        modern: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'scale-in': 'scaleIn 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-romantic': 'linear-gradient(135deg, #ffc9d0 0%, #ffb3c1 50%, #ffa8b8 100%)',
      },
      boxShadow: {
        'luxury': '0 20px 60px -15px rgba(0, 0, 0, 0.3)',
        'glow': '0 0 30px rgba(255, 201, 208, 0.4)',
      }
    },
  },
  plugins: [],
}
