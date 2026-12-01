/** @type {import('tailwindcss').Config} */

// Colors come from CSS variables in src/styles/globals.css, so the light
// (off-white and black) and dark (black and off-white) palettes share one set
// of names.
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{astro,html,js,ts,md,mdx}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        "accent-soft": token("accent-soft"),
      },
      fontFamily: {
        sans: ["Inter Variable", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces Variable", "ui-serif", "Georgia", "serif"],
      },
      maxWidth: {
        site: "76rem",
      },
    },
  },
  plugins: [],
};
