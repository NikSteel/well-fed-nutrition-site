import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

/**
 * Well Fed palette: sage greens, warm clay accents, oat/cream backgrounds.
 * Each custom palette defines the semantic tokens Chakra v3 needs for
 * `colorPalette="sage"` / `colorPalette="clay"` to work on any component.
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
        clay: {
          50: { value: "#fcf4ef" },
          100: { value: "#f8e4d8" },
          200: { value: "#f0c6ad" },
          300: { value: "#e6a17d" },
          400: { value: "#d97f55" },
          500: { value: "#c8653b" },
          600: { value: "#a9502e" },
          700: { value: "#873f27" },
          800: { value: "#6b3423" },
          900: { value: "#572c1f" },
          950: { value: "#30150d" },
        },
        oat: {
          50: { value: "#fdfbf7" },
          100: { value: "#f8f3ea" },
          200: { value: "#efe6d6" },
          300: { value: "#e2d4bb" },
        },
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
        clay: {
          solid: { value: "{colors.clay.600}" },
          contrast: { value: "white" },
          fg: { value: "{colors.clay.700}" },
          muted: { value: "{colors.clay.100}" },
          subtle: { value: "{colors.clay.50}" },
          emphasized: { value: "{colors.clay.200}" },
          focusRing: { value: "{colors.clay.500}" },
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
