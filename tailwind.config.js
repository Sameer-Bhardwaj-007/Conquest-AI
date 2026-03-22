import tailwindAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gemini: {
          bg: "#131314",
          card: "#1e1f20",
          border: "#3c4043",
        },
      },
    },
  },
  plugins: [tailwindAnimate],
};
