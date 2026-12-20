// scripts/prerender.mjs
// Writes one finished HTML file per page into dist, plus the sitemap.
import { readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");

const { pages, sitemap } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");
const HEAD = /<!--head-->[\s\S]*?<!--\/head-->/;
const APP = "<!--app-->";
if (!HEAD.test(template) || !template.includes(APP)) throw new Error("index.html lost its prerender markers");

await Promise.all(
  pages.map(({ path, head, render }) => {
    // Function replacers: page text may contain "$", as in "$260".
    const html = template.replace(HEAD, () => head).replace(APP, render);
    return writeFile(join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`), html);
  }),
);
await writeFile(join(dist, "sitemap.xml"), sitemap);
await rm(ssr, { recursive: true, force: true });
console.log(`prerendered ${pages.length} pages`);
