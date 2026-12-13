/** @type {import('tailwindcss').Config} */
// Tokens sampled from the TripMate V2 reference image.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
        sans: ["Inter", '"Noto Sans Arabic"', "system-ui", "sans-serif"],
        arabic: ['"Noto Sans Arabic"', "Inter", "sans-serif"],
      },
      colors: {
        midnight: "#12286e",
        nile: "#2450c8",
        indigo: { DEFAULT: "#3b33c9", dark: "#2f28a8" },
        sand: { DEFAULT: "#e8a33d", soft: "#fbe7be", ink: "#8a5a12" },
        teal: { verified: "#0b7a68", soft: "#ddf3ec" },
        mist: "#eef2fc",
        ink: "#10204a",
        body: "#2c3a6e",
        muted: "#5d6b9c",
        line: "#dfe5f7",
        chip: "#e7ebfb",
        side: { top: "#1d3dae", bottom: "#12286f" },
      },
      boxShadow: {
        card: "0 8px 24px -10px rgba(36,80,200,0.25)",
        pop: "0 20px 50px -16px rgba(18,40,110,0.45)",
        soft: "0 2px 8px rgba(36,80,200,0.12)",
      },
      borderRadius: { card: "22px" },
    },
  },
  plugins: [],
};
