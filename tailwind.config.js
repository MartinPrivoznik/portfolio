const { heroui } = require("@heroui/react");
const defaultTheme = require("tailwindcss/defaultTheme");

/**
 * Design tokens. Components pick a token or a `type-*` / shared utility from
 * styles/globals.css instead of inventing their own sizes, widths or colours.
 */

// Brand gradient used by the logo monogram.
const brand = {
  from: "#FF1CF7",
  to: "#b249f8",
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem" },
    },
    extend: {
      colors: {
        brand,
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
      },
      // Content widths by role, from narrowest to widest.
      maxWidth: {
        "card-sm": "19rem", // study cards
        card: "25rem", // home position cards
        narrow: "37.5rem", // single-column CV blocks, confirmation views
        content: "56rem", // timeline, project list
        wide: "62.5rem", // two-column blocks, forms
        page: "75rem", // full-width sections
      },
      minHeight: {
        hero: "17.5rem", // hero and subpage header band
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        dark: {
          colors: {
            primary: {
              DEFAULT: "#b249f8",
              foreground: "#000000",
            },
          },
        },
        light: {
          colors: {
            primary: {
              DEFAULT: "#00d2ff",
              foreground: "#ffffff",
            },
          },
        },
      },
    }),
  ],
};
