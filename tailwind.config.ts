import type { Config } from "tailwindcss";

// Note: In Tailwind CSS v4, configuration is primarily handled directly inside the CSS stylesheet (app/globals.css) using CSS variables and the @theme directive.
// This tailwind.config.ts file is provided for IDE autocomplete support and compatibility with standard toolchains.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
