// Tailwind is used only by the About us page. This theme is copied verbatim
// from the `tailwind.config` the product draft passed to the Tailwind Play CDN.
// The vendored Career / Job portal bundles ship their own prebuilt CSS.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./about-us/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        obsidian: '#06070A',
        darkCard: '#0D1017',
        lightCanvas: '#F8FAFC',
        slower: {
          navy: '#0A192F',
          dark: '#050505',
          blue: '#2563EB',
          cyan: '#22D3EE',
        },
      },
    },
  },
  plugins: [],
};
