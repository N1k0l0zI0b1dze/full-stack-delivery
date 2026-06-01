/** @type {import('tailwindcss').Config} */
module.exports = {
  // მიუთითე სწორი გზა src საქაღალდისკენ
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}", // თუ მომავალში აქ შექმნი კომპონენტებს
    "./src/**/*.{js,jsx,ts,tsx}" // ყოველი შემთხვევისთვის, მთლიანი src-ს მოცვა
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};