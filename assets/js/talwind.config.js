module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
      extend: {
        colors: {
          primary: '#1a3a6c',
          'primary-light': '#2a4d8e',
          'primary-dark': '#0d2a4d',
          secondary: '#e63946',
          'secondary-light': '#f25f5f',
          accent: '#ffd166',
          'accent-light': '#ffe08e',
        },
        fontFamily: {
          heading: ['Montserrat', 'sans-serif'],
          body: ['Poppins', 'sans-serif'],
        },
        boxShadow: {
          soft: '0 4px 20px rgba(0, 0, 0, 0.08)',
          medium: '0 8px 30px rgba(0, 0, 0, 0.12)',
          hard: '0 12px 40px rgba(0, 0, 0, 0.15)',
        },
      }
    },
    plugins: [],
  }