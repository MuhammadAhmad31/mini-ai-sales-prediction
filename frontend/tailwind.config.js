/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1240px"
      }
    },
    extend: {
      colors: {
        border: "hsl(0 0% 86%)",
        input: "hsl(0 0% 86%)",
        ring: "hsl(0 0% 12%)",
        background: "hsl(0 0% 98%)",
        foreground: "hsl(0 0% 7%)",
        primary: {
          DEFAULT: "hsl(0 0% 8%)",
          foreground: "hsl(0 0% 100%)"
        },
        secondary: {
          DEFAULT: "hsl(0 0% 95%)",
          foreground: "hsl(0 0% 10%)"
        },
        muted: {
          DEFAULT: "hsl(0 0% 95%)",
          foreground: "hsl(0 0% 40%)"
        },
        accent: {
          DEFAULT: "hsl(0 0% 92%)",
          foreground: "hsl(0 0% 10%)"
        },
        destructive: {
          DEFAULT: "hsl(0 0% 14%)",
          foreground: "hsl(0 0% 100%)"
        },
        card: {
          DEFAULT: "hsla(0 0% 100% / 0.85)",
          foreground: "hsl(0 0% 7%)"
        }
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem"
      },
      boxShadow: {
        panel: "0 18px 60px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        "page-glow": "none"
      }
    }
  },
  plugins: []
};
