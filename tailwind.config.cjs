/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#fafafa",
        ink: "#111111",
        accent: "#000000"
      },
      backgroundImage: {
        "paper-grid":
          "linear-gradient(to right, rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,.05) 1px, transparent 1px)"
      },
      fontFamily: {
        display: ["ui-serif","Georgia","serif"],
        body: ["ui-sans-serif","system-ui","Segoe UI","Roboto","Helvetica Neue","Arial","Noto Sans","sans-serif"]
      }
    }
  },
  plugins: [],
};
