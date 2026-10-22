/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        handwriting: ['Caveat', 'cursive'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        galaxy: {
          50: '#f5f0ff',
          100: '#ede5ff',
          200: '#dcc8ff',
          300: '#c4a0ff',
          400: '#a855f7',
          500: '#9333ea',
          600: '#7c2fee',
          700: '#6520d4',
          800: '#501aa8',
          900: '#3a1378',
          950: '#2a0d58',
        },
        cosmic: {
          50: '#fdf0ff',
          100: '#fce0ff',
          200: '#fbc8ff',
          300: '#f9a0ff',
          400: '#f26cff',
          500: '#ec4899',
          600: '#d12880',
          700: '#b01868',
          800: '#900f54',
          900: '#780944',
        },
        midnight: {
          900: '#060118',
          800: '#0a0420',
          700: '#120838',
          600: '#1c0e50',
        },
      },
      animation: {
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        'spin-medium': 'spin 20s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'drift': 'drift 25s linear infinite',
        'orbit': 'orbit 20s linear infinite',
        'bob': 'bob 5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'nebula-drift': 'nebulaDrift 30s ease-in-out infinite',
        'particle-rise': 'particleRise 15s linear infinite',
        'gradient-shift': 'gradientShift 6s ease infinite',
        'rainbow': 'rainbow 2s linear infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-15px) translateX(5px)' },
          '50%': { transform: 'translateY(-5px) translateX(-5px)' },
          '75%': { transform: 'translateY(-20px) translateX(3px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', filter: 'blur(60px)' },
          '50%': { opacity: '0.8', filter: 'blur(80px)' },
        },
        drift: {
          '0%': { transform: 'translateX(0) translateY(0) rotate(0deg)' },
          '100%': { transform: 'translateX(40px) translateY(-30px) rotate(360deg)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        nebulaDrift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.15' },
          '33%': { transform: 'translate(30px, -20px) scale(1.1)', opacity: '0.22' },
          '66%': { transform: 'translate(-20px, 15px) scale(0.95)', opacity: '0.18' },
        },
        particleRise: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.4' },
          '100%': { transform: 'translateY(-100vh) translateX(20px)', opacity: '0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        rainbow: {
          '0%': { filter: 'hue-rotate(0deg)' },
          '100%': { filter: 'hue-rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
