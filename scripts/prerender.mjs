import { build } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderPortfolioPage } from "../server/portfolio-page.js";

await build({
  build: { ssr: "src/prerender.tsx", outDir: "dist-ssr", copyPublicDir: false },
});
const { renderPages } = await import("../dist-ssr/prerender.js");
const pages = renderPages();
const template = await readFile("dist/index.html", "utf8");
for (const [path, page] of Object.entries(pages)) {
  const html = renderPortfolioPage(template, page, "https://bzcreators.com.ar");
  if (!html.includes('id="faq"') || !html.includes("<details")) throw new Error(`Faltan preguntas en ${path}`);
}
await mkdir("dist/.prerender", { recursive: true });
await writeFile("dist/.prerender/pages.json", JSON.stringify(pages));
console.log(`HTML inicial generado para ${Object.keys(pages).length} páginas comerciales.`);
