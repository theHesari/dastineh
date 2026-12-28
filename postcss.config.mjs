// Tailwind v4 through PostCSS (Turbopack runs it). Only files that use Tailwind (globals.css) are changed by it.
const config = { plugins: { "@tailwindcss/postcss": {} } };

export default config;
