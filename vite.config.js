
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import prerender from "@prerenderer/rollup-plugin";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    prerender({
      routes: [
        "/",
        "/404",
        "/contact-us",
        "/about-us",
        "/home-elevator-products",
        "/commercial-elevator-products",
        "/blogs",
        "/blogs/technical",
        "/blogs/non-technical",
        "/blog/wheelchair-accessible-elevator-buying-guide",
        "/blog/elevator-maintenance-tips",
        "/blog/hydraulic-home-elevator-works",
        "/blog/flat-belt-vs-steel-rope-elevators-difference",
        "/products",
        "/products/signature-traction-1101",
        "/products/prestige-mrl-rope-elevator-1110",
        "/products/prestige-mrl-flat-belt-elevator-1110",
        "/products/prestige-mrl-grooved-belt-elevator-1110",
        "/products/ground-hydraulic-elevator-1506",
        "/products/panorama-circular-elevator-1805",
        "/products/compact-360-panoramic-circular-elevator-1805",
        "/terms-and-conditions",
        "/privacy-policy",
        "/design-studio",
      ],

      renderer: "@prerenderer/renderer-puppeteer",

      rendererOptions: {
        renderAfterTime: 2000,
        skipThirdPartyRequests: true,
        protocolTimeout: 120000,
      },
    }),
  ],

  server: {
    proxy: {
      "/api": "http://127.0.0.1:5000",
    },
  },

  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || "";

          if (/\.(png|jpe?g|webp|avif|svg)$/i.test(name)) {
            return "assets/[name][extname]";
          }

          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
