import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tenavu.com",
  trailingSlash: "always",
  integrations: [sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", pt: "pt-BR" } } })],
  i18n: { locales: ["en", "pt"], defaultLocale: "en" },
  // Pages of the docs that left in SW-441: their old addresses lead to the new home.
  redirects: {
    // The page of the BOMs lived at /bom/ for a day (SW-447) and moved into Tools (SW-449).
    "/bom/": "/tools/bom/",
    "/pt/bom/": "/pt/tools/bom/",
    "/docs/logger/cloudhub/": "/docs/logger/find-a-call/",
    "/pt/docs/logger/cloudhub/": "/pt/docs/logger/find-a-call/",
    "/docs/logger/follow-a-record/": "/docs/logger/find-a-call/",
    "/pt/docs/logger/follow-a-record/": "/pt/docs/logger/find-a-call/",
    "/docs/audit/cloudhub/": "/docs/audit/find-a-line/",
    "/pt/docs/audit/cloudhub/": "/pt/docs/audit/find-a-line/",
    "/docs/errors/cloudhub/": "/docs/errors/existing-application/",
    "/pt/docs/errors/cloudhub/": "/pt/docs/errors/existing-application/",
  },
});
