import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0a0a0a", panel: "#131313", line: "#262626", brand: "#ef233c" },
    },
  },
} satisfies Config;
