// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        "8bit": ["8bitFont", "monospace"],
        pixel: ["8bitFont", '"Press Start 2P"', "monospace"],
      },
    },
  },
  plugins: [],
};
