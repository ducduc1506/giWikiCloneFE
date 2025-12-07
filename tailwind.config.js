/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Roboto Slab", "serif"],
      },
      colors: {
        iconNavMobile: "#ffc500",
        hoverIconNavMobile: "#ba8829",
        globalBgNav: "#3d285a",
        borderHome: "#deb76c",
        bgFrame: "#1b1d24",
      },
    },
  },
  plugins: [],
};
