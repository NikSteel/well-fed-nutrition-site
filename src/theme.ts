import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

/**
 * Well Fed palette: sage greens, sunflower gold accents, oat/cream backgrounds.
 * Each custom palette defines the semantic tokens Chakra v3 needs for
 * `colorPalette="sage"` / `colorPalette="gold"` to work on any component.
 */
const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        sage: {
          50: { value: "#f3f6f1" },
          100: { value: "#e3ebdf" },
          200: { value: "#c7d7c0" },
          300: { value: "#a3bd99" },
          400: { value: "#7e9f73" },
          500: { value: "#5f8455" },
          600: { value: "#4a6a42" },
          700: { value: "#3b5435" },
          800: { value: "#2f432b" },
          900: { value: "#243422" },
          950: { value: "#141d13" },
        },
        gold: {
          50: { value: "#fdf8e8" },
          100: { value: "#faedc4" },
          200: { value: "#f4dc92" },
          300: { value: "#ecc75f" },
          400: { value: "#e5b035" },
          500: { value: "#c08d1c" },
          600: { value: "#957015" },
          700: { value: "#6f5413" },
          800: { value: "#584313" },
          900: { value: "#483712" },
          950: { value: "#291e07" },
        },
        oat: {
          50: { value: "#fdfbf7" },
          100: { value: "#f8f3ea" },
          200: { value: "#efe6d6" },
          300: { value: "#e2d4bb" },
        },
      },
      // Max widths for page content. Change these to widen or narrow the whole site.
      sizes: {
        contentWide: { value: "86.4rem" }, // home, blog, header, footer
        contentContact: { value: "76.8rem" },
        contentArticle: { value: "57.6rem" }, // posts and pages
        contentNarrow: { value: "50.4rem" }, // blog intro, 404
        heroText: { value: "43.2rem" },
      },
      fonts: {
        heading: { value: "var(--font-heading), Georgia, 'Times New Roman', serif" },
        body: { value: "var(--font-body), system-ui, -apple-system, 'Segoe UI', sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        sage: {
          solid: { value: "{colors.sage.700}" },
          contrast: { value: "white" },
          fg: { value: "{colors.sage.800}" },
          muted: { value: "{colors.sage.100}" },
          subtle: { value: "{colors.sage.50}" },
          emphasized: { value: "{colors.sage.200}" },
          focusRing: { value: "{colors.sage.500}" },
        },
        gold: {
          solid: { value: "{colors.gold.400}" },
          contrast: { value: "#33260a" },
          fg: { value: "{colors.gold.700}" },
          muted: { value: "{colors.gold.100}" },
          subtle: { value: "{colors.gold.50}" },
          emphasized: { value: "{colors.gold.200}" },
          focusRing: { value: "{colors.gold.600}" },
        },
        ink: { value: "#2a2a26" },
        inkMuted: { value: "#5c5b54" },
      },
    },
  },
  globalCss: {
    "html, body": {
      bg: "oat.50",
      color: "ink",
    },
    "::selection": { bg: "sage.200" },
  },
});

export const system = createSystem(defaultConfig, config);
