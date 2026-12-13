/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heebo: ['Heebo', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#A855F7',
          dark: '#7E22CE',
          light: '#F3E8FF',
        },
        accent: '#F472B6',
        bg: '#FAF9FC',
        surface: '#FFFFFF',
        border: '#E9E5F0',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        info: '#3B82F6',
      },
      boxShadow: {
        card: '0 1px 2px rgba(31,27,45,0.06)',
        float: '0 8px 24px rgba(31,27,45,0.12)',
        'glow-primary': '0 4px 14px rgba(168,85,247,0.35)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
      },
    },
  },
  plugins: [],
}
