import { defineConfig } from "astro/config";

const site = process.env.SITE_URL || "https://gaotou.cc.cd";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  build: { format: "directory" },
});
