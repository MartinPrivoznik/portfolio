import { heroui } from "@heroui/react";
import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

/**
 * Design tokens. Components pick a token or a `type-*` / shared utility from
 * styles/globals.css instead of inventing their own sizes, widths or colours.
 */

// Brand gradient used by the logo monogram.
const brand = {
  from: "#FF1CF7",
  to: "#b249f8",
};

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // `xs` added before the defaults (not via `extend`), so it keeps its
    // place at the start of the min-width cascade.
    screens: { xs: "360px", ...defaultTheme.screens },
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem" },
      // Stops growing at the shell width (72rem), so wide screens get margins
      // instead of ever longer lines.
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1152px" },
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
        narrow: "37.5rem", // single-column CV blocks, confirmation views
        content: "56rem", // timeline, project list
        wide: "62.5rem", // two-column blocks, forms
        shell: "72rem", // navbar, page header band and the `container` cap
      },
      objectPosition: {
        // Cropped portrait photo: keeps the upper part (the face) and the right side.
        "upper-right": "right 30%",
      },
      minHeight: {
        hero: "17.5rem", // subpage header band
        "hero-lg": "24rem", // home page header band
        message: "78vh", // 404 and error pages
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
              // Full purple scale: flat and bordered variants use the shades
              // (e.g. primary-600), which would otherwise fall back to blue.
              // Dark themes run from dark (50) to light (900).
              50: "#3b0764",
              100: "#581c87",
              200: "#6b21a8",
              300: "#7e22ce",
              400: "#9333ea",
              500: "#a855f7",
              600: "#c084fc",
              700: "#d8b4fe",
              800: "#e9d5ff",
              900: "#f3e8ff",
              DEFAULT: "#b249f8",
              // White reads cleaner than black on the purple buttons and chips.
              foreground: "#ffffff",
            },
          },
        },
        light: {
          colors: {
            primary: {
              50: "#faf5ff",
              100: "#f3e8ff",
              200: "#e9d5ff",
              300: "#d8b4fe",
              400: "#c084fc",
              500: "#a855f7",
              600: "#9333ea",
              700: "#7e22ce",
              800: "#6b21a8",
              900: "#581c87",
              // Darker shade of the dark-theme purple, readable on white.
              DEFAULT: "#9333ea",
              foreground: "#ffffff",
            },
          },
        },
      },
    }),
  ],
};

export default config;
