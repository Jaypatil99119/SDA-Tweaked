/**
 * Regenerate ui/assets/css/app.css with:
 *   npm run build:ui (from the repository root)
 *
 * Loaded explicitly by ui/tailwind-input.css through Tailwind v4's @config directive.
 * The generated CSS is committed so normal Visual Studio/MSBuild builds do not require Node.js.
 */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./ui/**/*.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", ...defaultTheme.fontFamily.mono]
      },
      colors: {
        // Refined v2 Calm Slate-Navy Surfaces
        canvas: "var(--t-canvas, #070b13)",
        background: "var(--t-background, #0d1320)",
        surface: "var(--t-surface, #0d1320)",
        "surface-container-lowest": "var(--t-surface-container-lowest, #090e19)",
        "surface-container-low": "var(--t-surface-container-low, #121a2b)",
        "surface-container": "var(--t-surface-container, #161f32)",
        "surface-container-high": "var(--t-surface-container-high, #1e283e)",
        "surface-container-highest": "var(--t-surface-container-highest, #27324a)",
        "surface-variant": "var(--t-surface-variant, #27324a)",
        "surface-bright": "var(--t-surface-bright, #2d3a54)",

        // Deep Glacier Teal & Soft Glacier Cyan (Interactive / Primary)
        primary: "var(--t-primary, #85d6e6)",
        "primary-fixed": "var(--t-primary-fixed, #4cc3d9)",
        "primary-container": "var(--t-primary-container, #28829c)",
        "primary-deep": "var(--t-primary-deep, #1e6a80)",
        "on-primary": "var(--t-on-primary, #f8fafc)",
        "on-primary-container": "var(--t-on-primary-container, #f8fafc)",

        // Muted Sage Emerald (Healthy / Approve only)
        secondary: "var(--t-secondary, #6ad0a2)",
        "secondary-container": "var(--t-secondary-container, #38b27c)",
        "on-secondary": "var(--t-on-secondary, #052318)",

        // Muted Gold (Caution / Unsaved dirty indicators)
        warning: "var(--t-warning, #e6be73)",
        "warning-container": "var(--t-warning-container, #d49e3d)",

        // Muted Rose-Crimson (Errors / Destructive — calm, zero neon glare)
        error: "var(--t-error, #df8a8c)",
        "error-strong": "var(--t-error-strong, #b34d50)",
        "error-container": "var(--t-error-container, #8f3538)",
        "on-error": "var(--t-on-error, #fbf6f6)",
        "on-error-container": "var(--t-on-error-container, #f5d0d1)",

        // Cool Slate Typography
        "on-surface": "var(--t-on-surface, #e4eaf4)",
        "on-surface-variant": "var(--t-on-surface-variant, #96a4b8)",
        "on-surface-subtle": "var(--t-on-surface-subtle, #64748b)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};
