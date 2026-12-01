// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://arthurhenry.dev",
  // Emit about.html and projects.html (not about/index.html) so URLs stay
  // /about and /projects on Cloudflare Pages, exactly as with the Next.js export.
  build: {
    format: "file",
  },
  trailingSlash: "never",
  // About now lives on the home page; keep old /about links working.
  redirects: {
    "/about": "/#about",
  },
});
