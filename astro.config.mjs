import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tenavu.com",
  trailingSlash: "always",
  i18n: { locales: ["en", "pt"], defaultLocale: "en" },
  redirects: { "/": "/docs/", "/pt/": "/pt/docs/" },
});
