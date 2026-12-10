// Gera public/og.png (1200x630) a partir de scripts/og/og.html.
// Uso: npm run og   (precisa do Playwright com Chromium instalado)
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL(path.join(raiz, "scripts/og/og.html")).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(raiz, "public/og.png"), type: "png" });
await browser.close();
console.log("public/og.png gerada");
