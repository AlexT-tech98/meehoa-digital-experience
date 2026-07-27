import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Meehoa design tokens — warm, quiet, editorial. No terracotta, no cliché floral pink.
        paper: "#FAF7F1", // warm white — base background
        linen: "#F1EBE0", // beige — section alternation
        ink: "#1B1812", // near-black text
        moss: "#5F6A4C", // muted sage — primary accent, evokes stem/leaf not petal
        clay: "#8C7E6A", // warm grey-brown — secondary text, dividers
        mist: "#E4DDCF", // hairline borders
        cream: "#FFFDF9",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.18em",
      },
      maxWidth: {
        content: "1400px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
