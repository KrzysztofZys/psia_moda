import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  ROUTES,
  SITE_URL,
  getCanonicalUrl,
  renderHeadTags,
} from "../src/data/seo.js";

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, "dist");
const ssrDir = path.join(projectRoot, "dist-ssr");
const templatePath = path.join(distDir, "index.html");

const template = await readFile(templatePath, "utf8");

if (
  !template.includes("<!--seo-->") ||
  !template.includes("<!--/seo-->") ||
  !template.includes('<div id="root"></div>')
) {
  throw new Error("The built index.html is missing the expected prerender markers.");
}

const { render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

function createPage(url) {
  return template
    .replace(
      /<!--seo-->[\s\S]*?<!--\/seo-->/,
      `<!--seo-->\n    ${renderHeadTags(url)}\n    <!--/seo-->`,
    )
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
}

function getOutputPath(routePath) {
  return routePath === "/"
    ? path.join(distDir, "index.html")
    : path.join(distDir, `${routePath.slice(1)}.html`);
}

for (const route of ROUTES) {
  const outputPath = getOutputPath(route.path);
  await writeFile(outputPath, createPage(route.path));
  console.log(`Prerendered ${route.path} -> ${path.relative(projectRoot, outputPath)}`);
}

const notFoundPath = path.join(distDir, "404.html");
await writeFile(notFoundPath, createPage("/404"));
console.log(`Prerendered 404 -> ${path.relative(projectRoot, notFoundPath)}`);

const sitemapEntries = ROUTES.map(
  (route) =>
    `  <url>\n    <loc>${getCanonicalUrl(route.path)}</loc>\n    <changefreq>${route.changeFrequency}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`,
).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

await writeFile(path.join(distDir, "sitemap.xml"), sitemap);
console.log("Generated dist/sitemap.xml");

await rm(ssrDir, { recursive: true, force: true });
console.log("Prerender complete.");
