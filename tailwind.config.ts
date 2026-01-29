import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f9fe",
          100: "#e7f1fd",
          500: "#1C76BA",
          700: "#0E4F77"
        }
      }
    }
  },
  plugins: []
} satisfies Config;

