import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist/public");
const seo = JSON.parse(await readFile(path.join(root, "src/lib/seo-pages.json"), "utf8"));
const headings = JSON.parse(await readFile(path.join(root, "src/lib/seo-headings.json"), "utf8"));
const manifest = JSON.parse(await readFile(path.join(output, ".vite/manifest.json"), "utf8"));
const template = await readFile(path.join(output, "index.html"), "utf8");
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const absolute = (value) => new URL(value, `${seo.siteUrl}/`).href;
const pageUrl = (page) => `${seo.siteUrl}${page.path === "/" ? "/" : page.path}`;

function setTag(html, pattern, tag) {
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace("</head>", `${tag}\n  </head>`);
}

function setMeta(html, attribute, key, value) {
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["'][^>]*>`, "i");
  return setTag(html, pattern, `<meta ${attribute}="${key}" content="${escape(value)}" />`);
}

const business = {
  "@type": "HVACBusiness",
  "@id": `${seo.siteUrl}/#business`,
  name: seo.siteName,
  url: `${seo.siteUrl}/`,
  logo: absolute(seo.logo),
  image: absolute(seo.defaultImage),
  telephone: seo.phone,
  email: seo.email,
  areaServed: seo.areaServed.map((name) => ({ "@type": "Place", name })),
};

const previousNodeEnv = process.env.NODE_ENV;
process.env.NODE_ENV = "production";
const server = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  mode: "production",
  server: { middlewareMode: true, hmr: false },
});
try {
const { renderPage } = await server.ssrLoadModule("/src/entry-server.tsx");
for (const page of seo.pages) {
  if (!page.path.startsWith("/") || page.path.includes("..")) throw new Error(`Invalid SEO route: ${page.path}`);
  const url = pageUrl(page);
  let html = setTag(template, /<title>[\s\S]*?<\/title>/i, `<title>${escape(page.title)}</title>`);
  let body = renderPage(page.path);
  for (const entry of Object.values(manifest)) {
    if (entry.src && entry.file) body = body.replaceAll(`/${entry.src}`, `${process.env.BASE_PATH}${entry.file}`);
  }
  if (body.includes("/src/assets/")) throw new Error(`Unresolved prerendered image on ${page.path}`);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  html = setTag(html, /<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escape(url)}" />`);
  for (const [attribute, key, value] of [
    ["name", "description", page.description],
    ["name", "robots", "index, follow"],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["property", "og:url", url],
    ["property", "og:type", page.kind === "article" ? "article" : "website"],
    ["property", "og:image", absolute(seo.defaultImage)],
    ["property", "og:site_name", seo.siteName],
    ["property", "og:locale", "en_CA"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
    ["name", "twitter:image", absolute(seo.defaultImage)],
  ]) html = setMeta(html, attribute, key, value);

  const graph = [business, { "@type": "WebSite", "@id": `${seo.siteUrl}/#website`, name: seo.siteName, url: `${seo.siteUrl}/` }];
  if (page.kind === "article") graph.push({
    "@type": "BlogPosting",
    headline: headings[page.path] ?? page.heading ?? page.title,
    description: page.description,
    mainEntityOfPage: url,
    image: absolute(seo.defaultImage),
    datePublished: page.datePublished,
    author: { "@type": "Organization", name: seo.siteName },
    publisher: { "@id": business["@id"] },
  });
  if (page.kind === "service" || page.kind === "location") graph.push({
    "@type": "Service",
    name: page.serviceType,
    serviceType: page.serviceType,
    url,
    description: page.description,
    provider: { "@id": business["@id"] },
    areaServed: { "@type": "Place", name: page.areaName ? `${page.areaName}, Calgary, Alberta` : "Calgary, Alberta" },
  });
  html = html.replace(/<script id="seo-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>\s*/i, "");
  html = html.replace("</head>", `<script id="seo-structured-data" type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>\n  </head>`);
  const destination = page.path === "/" ? path.join(output, "index.html") : path.join(output, page.path.slice(1), "index.html");
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
}
} finally {
  await server.close();
  if (previousNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = previousNodeEnv;
}

const urls = seo.pages.map((page) => `  <url><loc>${escape(pageUrl(page))}</loc></url>`).join("\n");
await writeFile(path.join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Prerendered full page content, SEO metadata and sitemap for ${seo.pages.length} routes.`);
