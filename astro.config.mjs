// @ts-check
import node from "@astrojs/node";
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  site: "https://ucsbattle.ru",
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.fontsource(),
      // Specify weights that are actually used
      weights: [400, 600],
      // Specify styles that are actually used
      styles: ["normal"],
      // Download only font files for characters used on the page
      subsets: ["latin", "cyrillic"],
      // Download more font formats
      formats: ["woff2", "woff"],
      fallbacks: ["sans-serif"],
    },
    {
      name: "Hooskai Chamfered Square",
      cssVariable: "--font-hooskai",
      provider: fontProviders.local(),
      // Specify weights that are actually used
      options: {
        variants: [
          {
            src: [
              "./src/assets/fonts/HooskaiChamferedSquare/HooskaiChamferedSquare-Regular.woff2",
            ],
            weight: "normal",
            style: "normal",
          },
          {
            src: [
              "./src/assets/fonts/HooskaiChamferedSquare/HooskaiChamferedSquare-Regular.woff",
            ],
            weight: "normal",
            style: "normal",
          },
          {
            src: [
              "./src/assets/fonts/HooskaiChamferedSquare/HooskaiChamferedSquare-Regular.ttf",
            ],
            weight: "normal",
            style: "normal",
          },
        ],
      },
      fallbacks: ["monospace"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});
