/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}", // Adicionamos SCSS aqui
  ],
  theme: {
    extend: {
      colors: {
        azul: {
          menu: "var(--azul-menu)",
        },
        cinza: {
          background: "var(--mat-sys-background)",
        },
        branco: "var(--branco)",
        primary: "var(--primary-color)",
      },
    },
  },
  plugins: [],
};
