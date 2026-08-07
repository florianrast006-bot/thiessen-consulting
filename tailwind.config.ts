import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1160px",
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1F3D2E",
          dark: "#122419",
          light: "#3E6B52",
          50: "#EEF3F0",
          100: "#D6E3DB",
          200: "#AFC9BB",
          300: "#87AF9B",
          400: "#5F947C",
          500: "#3E6B52",
          600: "#2C5140",
          700: "#1F3D2E",
          800: "#152A20",
          900: "#0D1B15",
        },
        wood: {
          DEFAULT: "#6B4226",
          dark: "#4A2D18",
          light: "#9C6B41",
          50: "#F5EDE3",
          100: "#E8D5BF",
          200: "#D3B48C",
          300: "#BC9264",
          400: "#9C6B41",
          500: "#6B4226",
          600: "#573419",
        },
        copper: {
          DEFAULT: "#B5651D",
          dark: "#8C4E17",
          light: "#D68A47",
        },
        sand: {
          50: "#FCFAF5",
          100: "#FAF6EE",
          200: "#F1EAD9",
          300: "#E6DBC2",
          400: "#D9CAA6",
        },
        ink: {
          DEFAULT: "#211D18",
          muted: "#5B5750",
          faint: "#8A8478",
        },
        line: "#E2D9C6",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(to right, rgba(31,61,46,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,61,46,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
