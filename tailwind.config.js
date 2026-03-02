/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // na koa js sy jsx raha tsy mampiasa typescript
  ],
  theme: {
    extend: {
      colors :{
        primary :"#050816",
        secondary : "#aaa6c3",
        tertiary :"#151030",
        "black-100" :"#100d25",
        "black-200" : "#0900325",
        "white-100" : "f3f3f3",
      },
      boxShadow :{
        card : "0px 35px 120px -15px #211e35",
      },
      screens :{
        xs:"450px",
      },
      backgroundImage:{
        "hero-pattern" :"relative z-0",
      },

    },
  },
  plugins: [],
}
