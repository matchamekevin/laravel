/** @type {import('tailwindcss').Config} */ 
export default { 
  content: ["./resources/**/*.blade.php","./resources/**/*.js","./resources/**/*.vue"], 
  theme: { 
    extend: { 
      colors: { 
        corporate: { 
          blue: "#172243", 
          orange: "#fb9c08", 
        }, 
      }, 
      fontFamily: { 
        corbel: ["Corbel","sans-serif"], 
      }, 
    }, 
  }, 
  plugins: [], 
} 
