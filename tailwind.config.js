// tailwind.config.js
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,scss}',  // Ensure this includes all your components and pages
      './components/**/*.{js,ts,jsx,tsx,scss}',
      './app/**/*.{js,ts,jsx,tsx,scss}',     // Include app directory if using Next.js 13 or above
    ],
    theme: {
      extend: {
        fontFamily: {
          montserrat: ['Montserrat', 'sans-serif'],
          inter: ['Inter', 'sans-serif'],
          poppins: ['Poppins', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  