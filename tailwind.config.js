/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        'gradient-start': '#FEE182',
        'gradient-end': '#FFC47E',
        'text-default': '#644B23',
        'text-gray-custom': '#B1A490',
        'input-icon-color': '#FFAD84',
        'button-color-1': '#FFAD84',
        'button-color-2': '#FFAD84',
        'input-border-color': '#FFC47E',
        'diary-color': '#FFE382',
        'diary-icon-hover' : '#FFE39D',
        'button-color-3': '#FFC47E',
        'input-color': '#FFC47E',
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, #FEE182 11%, #FFC47E 100%)',
        'signup-icon' : 'linear-gradient(180deg, #FFF78A 0%, #FFAD84 100%)'
      },
    },
  },
  plugins: [],
}

