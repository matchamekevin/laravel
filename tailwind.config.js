import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/views/**/*.blade.php',   // Blade templates
    './resources/js/**/*.js',             // React JS
    './resources/js/**/*.jsx',            // React JSX
    './resources/js/**/*.tsx',            // React TSX
    './app/Filament/**/*.php',            // Filament classes
    './resources/filament/**/*.php',      // Filament resources
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [forms],
}