# Using command line (run from project root)
echo "module.exports = {
  content: ['./*.html', './assets/js/*.js'],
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
    }
  },
  plugins: [],
}" > tailwind.config.js