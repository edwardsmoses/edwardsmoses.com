const fs = require("node:fs");
const path = require("node:path");
const { load } = require("cheerio");
const { siteUrl } = require("../site-meta-data.json");

const output = (...parts) => path.join(__dirname, "..", "public", ...parts);
const read = (...parts) => fs.readFileSync(output(...parts), "utf8");

// Follow the sitemap index instead of assuming there is only one sitemap file.
function sitemapPages() {
  const index = load(read("sitemap-index.xml"), { xmlMode: true });
  const pages = [];
  for (const loc of index("sitemap > loc")) {
    const part = new URL(index(loc).text());
    if (part.origin !== siteUrl) throw new Error(`Unexpected sitemap: ${part}`);
    const xml = load(read(part.pathname), { xmlMode: true });
    for (const entry of xml("url")) {
      const url = new URL(xml(entry).find("loc").text());
      if (url.origin !== siteUrl || !url.pathname.endsWith("/")) {
        throw new Error(`Unexpected public URL: ${url}`);
      }
      pages.push({
        url: url.href,
        path: url.pathname,
        lastmod: xml(entry).find("lastmod").text(),
      });
    }
  }
  return pages;
}

module.exports = { output, read, sitemapPages };
