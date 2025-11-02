/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "./node_modules/@shadcn/ui/dist/**/*.js"
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem"
    },
    extend: {
      colors: {
        background: "#070707",
        foreground: "#f5f5f5",
        muted: {
          DEFAULT: "#1a1a1a",
          foreground: "#c2c2c2"
        },
        accent: {
          DEFAULT: "#1f1f1f",
          foreground: "#f5f5f5"
        },
        border: "#1e1e1e",
        ring: "#6d6dff"
      },
      fontFamily: {
        sans: ["var(--font-satoshi)", "Inter", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at center, rgba(255,255,255,0.12), transparent 60%)"
      },
      boxShadow: {
        glass: "0 20px 40px rgba(0,0,0,0.45)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};
