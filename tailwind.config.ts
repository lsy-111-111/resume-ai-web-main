import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11130F",
        paper: "#F1ECE1",
        card: "#FBFAF5",
        sand: "#E6DCC8",
        gold: "#C6A24A",
        "gold-dark": "#8E6F22",
        "muted-foreground": "#6F6A5F",
        brand: {
          50: "#F7F0D8",
          100: "#EFE2B8",
          300: "#D9BF70",
          500: "#C6A24A",
          600: "#A9822D",
          700: "#755B20"
        },
        mint: {
          50: "#EDF4ED",
          400: "#8EA882",
          500: "#55704F"
        }
      },
      borderRadius: {
        button: "999px",
        card: "22px",
        field: "12px"
      },
      boxShadow: {
        soft: "0 18px 44px rgba(17, 19, 15, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
