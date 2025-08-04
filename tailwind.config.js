/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0d9488',
        secondary: '#14b8a6',
        accent: '#06b6d4',
        dark: '#1f2937',
        light: '#f8fafc',
        gray: {
          100: '#f8f9fa',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',
          600: '#6c757d',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
        },
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        }
      },
      fontFamily: {
        'sans': ['Pretendard-Regular', 'Poppins', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'pretendard': ['Pretendard-Regular', 'sans-serif'],
        'cookie': ['CookieRun-Regular', 'sans-serif'],
        'scdream': ['S-Core Dream', 'sans-serif'],
        'spoqa': ['Spoqa Han Sans Neo', 'sans-serif'],
        'moneygraphy': ['Moneygraphy-Rounded', 'sans-serif'],
        'scoredream-light': ['S-CoreDream-3Light', 'sans-serif'],
        'gmarket': ['GmarketSansMedium', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
      },
      backgroundImage: {
        'banner-1': "url('/assets/images/hospital-building.jpg')",
        'banner-2': "url('/assets/images/doctor-professional.jpg')",
        'banner-3': "url('/assets/images/operating-room.jpg')",
        'contact-bg': "url('/assets/images/contact-bg.jpg')",
        'video-bg': "url('/assets/images/doctor-professional.jpg')",
        'page-heading': "url('/assets/images/hospital-building.jpg')",
        'treatment-bg': "url('/assets/images/operating-room.jpg')",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
} 