/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app//*.{js,ts,jsx,tsx}",
    "./pages//*.{js,ts,jsx,tsx}",
    "./components//*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#054239",
        p_dark: "#00897B",
        p_light: "#8DCDB8",
        blue: "#5536DA",
        darky: "#202123",
        Middle: "#343541",
        w: "#FFFFFF",
        goldd: "#B9A779",
      },
    },
  },
  plugins: [],
};
