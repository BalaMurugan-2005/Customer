/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Amazon Colors
        'amazon-blue': '#232f3e',
        'amazon-yellow': '#ff9900',
        'amazon-orange': '#ffa41c',
        'amazon-light-blue': '#37475a',
        'amazon-dark-blue': '#131921',
        'amazon-gray': '#f3f3f3',
        'amazon-dark-gray': '#565959',
        
        // Status Colors
        'status-green': '#007600',
        'status-red': '#cc0c39',
        'status-orange': '#c45500',
        'status-yellow': '#ffd814',
        'status-blue': '#0066c0',
        
        // Category Colors
        'cat-electronic': '#00a8e1',
        'cat-fashion': '#e47911',
        'cat-home': '#2874f0',
        'cat-books': '#fb641b',
        'cat-beauty': '#ff9f00',
        'cat-sports': '#1a9d49',
      },
      fontFamily: {
        'sans': ['"Amazon Ember"', 'Arial', 'sans-serif'],
        'ember': ['"Amazon Ember"', 'sans-serif'],
        'arial': ['Arial', 'sans-serif'],
      },
      fontSize: {
        'amazon-xs': ['11px', '14px'],
        'amazon-sm': ['12px', '16px'],
        'amazon-base': ['13px', '19px'],
        'amazon-lg': ['14px', '20px'],
        'amazon-xl': ['17px', '24px'],
        'amazon-2xl': ['21px', '28px'],
        'amazon-3xl': ['28px', '36px'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'amazon': '0 2px 5px rgba(15, 17, 17, .15)',
        'amazon-lg': '0 4px 10px rgba(15, 17, 17, .2)',
        'amazon-xl': '0 8px 20px rgba(15, 17, 17, .25)',
        'amazon-inner': 'inset 0 1px 2px rgba(15, 17, 17, .15)',
        'dropdown': '0 2px 4px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.1)',
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-in',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-amazon': 'linear-gradient(to bottom, #f7f8fa, #e7e9ec)',
        'gradient-yellow': 'linear-gradient(to bottom, #f7dfa5, #f0c14b)',
        'gradient-orange': 'linear-gradient(to bottom, #f6c88f, #ed9220)',
        'gradient-blue': 'linear-gradient(to bottom, #6d9ce8, #3b7bbf)',
      },
      borderRadius: {
        'amazon': '3px',
        'amazon-lg': '8px',
        'amazon-xl': '12px',
      }
    },
  },
  plugins: [],
}