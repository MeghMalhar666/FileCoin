import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'funnel-display': ['var(--font-funnel-display)', 'system-ui', 'sans-serif'],
        'funnel-sans': ['var(--font-funnel-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Ticketchain brand (updated)
        background: '#28587B',  // base background
        primary: '#EEEEFF',     // headers / primary text
        secondary: '#7F7CAF',   // buttons / highlights
        accent: '#9FB4C7',      // links / icons
        muted: '#9FB4C7',       // subdued text
        'brand-dark': '#28587B',
        'brand-light': '#EEEEFF',
      },
      screens: {
        'sm': '640px',    // Default Tailwind 'sm'
        'md': '768px',    // Default Tailwind 'md'
        'lg': '1024px',   // Default Tailwind 'lg'
      },
      backgroundImage: {
        'white-pattern': "url('/assets/background/white.svg')",
        'blue-pattern': "url('/assets/background/blue.jpg')",
      },
    },
  },
  plugins: [],
};

export default config;