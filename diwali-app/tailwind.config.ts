import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'diwali-gold': '#FFD700',
        'diwali-orange': '#FF6B35',
        'diwali-red': '#DC143C',
        'diwali-deep-blue': '#1E3A8A',
        'diwali-dark-purple': '#4C1D95',
        'diwali-light-gold': '#FFF8DC',
        'diwali-deep-orange': '#FF4500',
        'diwali-maroon': '#800000',
        'diwali-navy': '#000080',
      },
      fontFamily: {
        'poppins': ['Poppins', 'system-ui', 'sans-serif'],
        'sans': ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'text-reveal': 'textReveal 0.8s ease-out forwards',
        'fade-in-delayed': 'fadeIn 1s ease-out 0.5s forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'float-1': 'float1 4s ease-in-out infinite',
        'float-2': 'float2 5s ease-in-out infinite',
        'float-3': 'float3 6s ease-in-out infinite',
        'gradient-shift': 'gradientShift 10s ease-in-out infinite',
        'rotate': 'rotate 20s linear infinite',
        'flicker': 'flicker 2s ease-in-out infinite alternate',
        'sparkle-pass': 'sparklePass 3s ease-in-out infinite',
        'rotate-rangoli': 'rotateRangoli 30s linear infinite',
        'spark-burst': 'sparkBurst 1.5s ease-out forwards',
        'rocket-launch': 'rocketLaunch 1.5s ease-out forwards',
        'sky-explosion': 'skyExplosion 1.5s ease-out forwards',
        'firework-burst': 'fireworkBurst 2s ease-out forwards',
        'message-from-explosion': 'messageFromExplosion 3s ease-out forwards',
      },
      keyframes: {
        textReveal: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(30px) scale(0.9)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0) scale(1)' 
          },
        },
        fadeIn: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(20px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0)' 
          },
        },
        slideInLeft: {
          '0%': { 
            opacity: '0', 
            transform: 'translateX(-50px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateX(0)' 
          },
        },
        slideInRight: {
          '0%': { 
            opacity: '0', 
            transform: 'translateX(50px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateX(0)' 
          },
        },
        float1: {
          '0%, 100%': { 
            transform: 'translateY(0px) translateX(0px) rotate(0deg) scale(1)' 
          },
          '25%': { 
            transform: 'translateY(-15px) translateX(8px) rotate(90deg) scale(1.1)' 
          },
          '50%': { 
            transform: 'translateY(-25px) translateX(0px) rotate(180deg) scale(0.9)' 
          },
          '75%': { 
            transform: 'translateY(-15px) translateX(-8px) rotate(270deg) scale(1.1)' 
          },
        },
        float2: {
          '0%, 100%': { 
            transform: 'translateY(0px) translateX(0px) rotate(0deg) scale(1)' 
          },
          '20%': { 
            transform: 'translateY(-8px) translateX(12px) rotate(72deg) scale(1.05)' 
          },
          '40%': { 
            transform: 'translateY(-20px) translateX(5px) rotate(144deg) scale(0.95)' 
          },
          '60%': { 
            transform: 'translateY(-30px) translateX(-8px) rotate(216deg) scale(1.1)' 
          },
          '80%': { 
            transform: 'translateY(-12px) translateX(-15px) rotate(288deg) scale(0.9)' 
          },
        },
        float3: {
          '0%, 100%': { 
            transform: 'translateY(0px) translateX(0px) scale(1) rotate(0deg)' 
          },
          '16%': { 
            transform: 'translateY(-5px) translateX(10px) scale(1.05) rotate(60deg)' 
          },
          '33%': { 
            transform: 'translateY(-18px) translateX(18px) scale(0.95) rotate(120deg)' 
          },
          '50%': { 
            transform: 'translateY(-35px) translateX(8px) scale(1.1) rotate(180deg)' 
          },
          '66%': { 
            transform: 'translateY(-22px) translateX(-12px) scale(0.9) rotate(240deg)' 
          },
          '83%': { 
            transform: 'translateY(-8px) translateX(-20px) scale(1.05) rotate(300deg)' 
          },
        },
        gradientShift: {
          '0%, 100%': { 
            backgroundPosition: '0% 50%' 
          },
          '50%': { 
            backgroundPosition: '100% 50%' 
          },
        },
        rotate: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        flicker: {
          '0%, 100%': { 
            opacity: '1', 
            transform: 'translateX(-50%) scale(1)' 
          },
          '50%': { 
            opacity: '0.8', 
            transform: 'translateX(-50%) scale(1.1)' 
          },
        },
        sparklePass: {
          '0%': { left: '-100%' },
          '50%': { left: '100%' },
          '100%': { left: '100%' },
        },
        rotateRangoli: {
          'from': { backgroundPosition: '0 0' },
          'to': { backgroundPosition: '400px 400px' },
        },
        sparkBurst: {
          '0%': { 
            opacity: '1', 
            transform: 'translate(-50%, -50%) scale(1)' 
          },
          '50%': { 
            opacity: '0.8', 
            transform: 'translate(-50%, -50%) scale(1.2)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) scale(0.5)' 
          },
        },
        rocketLaunch: {
          '0%': { 
            transform: 'translateY(0) scale(1)', 
            opacity: '1' 
          },
          '80%': { 
            transform: 'translateY(-80vh) scale(0.8)', 
            opacity: '0.8' 
          },
          '100%': { 
            transform: 'translateY(-85vh) scale(0.6)', 
            opacity: '0' 
          },
        },
        skyExplosion: {
          '0%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) scale(0)' 
          },
          '10%': { 
            opacity: '1', 
            transform: 'translate(-50%, -50%) scale(0.5)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) scale(2)' 
          },
        },
        fireworkBurst: {
          '0%': { 
            opacity: '1', 
            transform: 'translate(-50%, -50%) translateY(0px) scale(1)' 
          },
          '50%': { 
            opacity: '0.9', 
            transform: 'translate(-50%, -50%) translateY(-60px) scale(1.2)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) translateY(-120px) scale(0.3)' 
          },
        },
        messageFromExplosion: {
          '0%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) scale(0.5) translateY(-20px)' 
          },
          '20%': { 
            opacity: '1', 
            transform: 'translate(-50%, -50%) scale(1.2) translateY(0px)' 
          },
          '80%': { 
            opacity: '1', 
            transform: 'translate(-50%, -50%) scale(1) translateY(0px)' 
          },
          '100%': { 
            opacity: '0', 
            transform: 'translate(-50%, -50%) scale(0.8) translateY(10px)' 
          },
        },
      },
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};

export default config;