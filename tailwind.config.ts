import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        everspan: {
          navy: "#09265D",
          charcoal: "#414141",
          blue: "#1456A0",
          light: "#F2F4F7",
          border: "#D7DCE3",
          white: "#FFFFFF"
        }
      },
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
