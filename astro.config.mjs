// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL e BASE_PATH vêm do ambiente (CI/Pages). Padrões servem para rodar local.
// Produção: BASE_PATH=/<repo>/   Preview de PR: BASE_PATH=/<repo>/pr-preview/pr-N/
const site = process.env.SITE_URL ?? "http://localhost:4321";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
