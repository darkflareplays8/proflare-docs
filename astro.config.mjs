import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://docs.proflare.dev",
  integrations: [
    starlight({
      title: "ProFlare Docs",
      customCss: ["./src/styles/custom.css"],
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/darkflareplays8" },
      ],
      sidebar: [
        {
          label: "npm",
          items: [
            { label: "pages-direct-upload", items: [{ autogenerate: { directory: "npm/pages-direct-upload" } }] },
            { label: "sigv4-lite", items: [{ autogenerate: { directory: "npm/sigv4-lite" } }] },
            { label: "ascii-stream", items: [{ autogenerate: { directory: "npm/ascii-stream" } }] },
            { label: "edge-64", items: [{ autogenerate: { directory: "npm/edge-64" } }] },
          ],
        },
      ],
    }),
  ],
});
