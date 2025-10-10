/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:"#eef4ff",100:"#dbe7ff",200:"#bfd3ff",300:"#93b3ff",400:"#6a93ff",
          500:"#4a79ff",600:"#3a63e6",700:"#2f4fc0",800:"#263f97",900:"#1f3578",
        }
      },
      borderRadius: { '2xl': '1rem', '3xl': '1.25rem' },
      boxShadow: { 'soft': '0 10px 30px -10px rgba(0,0,0,0.35)' }
    },
  },
  plugins: [],
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
