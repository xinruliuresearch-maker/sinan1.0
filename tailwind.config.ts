import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}",
    "./rules/**/*.{ts,tsx}",
    "./ai/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem"
    },
    extend: {
      colors: {
        border: "#D7E1E8",
        input: "#D7E1E8",
        ring: "#0E7490",
        background: "#F4F7F9",
        foreground: "#0F172A",
        primary: {
          DEFAULT: "#0F4C5C",
          foreground: "#F8FAFC"
        },
        secondary: {
          DEFAULT: "#DCEEF2",
          foreground: "#164E63"
        },
        accent: {
          DEFAULT: "#1D7874",
          foreground: "#F0FDFA"
        },
        muted: {
          DEFAULT: "#E8EEF2",
          foreground: "#52606D"
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A"
        },
        danger: {
          DEFAULT: "#C2410C",
          foreground: "#FFF7ED"
        }
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem"
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 76, 92, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
