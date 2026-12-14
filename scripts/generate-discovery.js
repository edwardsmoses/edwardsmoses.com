const fs = require("node:fs");
const path = require("node:path");
const { load } = require("cheerio");
const Turndown = require("turndown");
const { markdownPath } = require("../src/lib/public-content");
const { shortTitle, description, siteUrl } = require("../site-meta-data.json");
const { output, read, sitemapPages } = require("./public-pages");

const converter = new Turndown({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
});
const groups = new Map([["Website", []]]);
const files = new Set();

for (const page of sitemapPages()) {
  const $ = load(read(page.path, "index.html"));
  const main = $("main");
  const canonical = $('link[rel="canonical"]').attr("href");
  if (
    main.length !== 1 ||
    canonical !== page.url ||
    /noindex/i.test($('meta[name="robots"]').attr("content"))
  ) {
    throw new Error(`Expected one public page at ${page.url}`);
  }
  const title = main.find("h1").text().trim().replace(/\s+/g, " ");
  const section =
    $('meta[property="article:section"]').attr("content") || "Website";
  const alternate = markdownPath(page.path);
  if (!groups.has(section)) groups.set(section, []);
  groups
    .get(section)
    .push(`- [${title}](${page.url}) · [Markdown](${siteUrl}${alternate})`);

  // Keep the article, code samples and related links, without site controls or comments.
  main
    .find(
      "h1, button, svg, canvas, script, form, #info, .commentsWrapper, .gatsby-remark-prismjs-copy-button-container, [role=status], [aria-hidden=true]:not(.client-quote), img[alt='']",
    )
    .remove();
  main.find(".home-contact a").wrap("<p></p>");
  main.find("li h2:has(a)").each((_, node) => {
    const link = $(node).find("a").first();
    $(node).replaceWith($("<strong>").append(link.text(link.text())));
  });
  main.find("a[href], img[src]").each((_, node) => {
    const attr = node.name === "a" ? "href" : "src";
    $(node).attr(attr, new URL($(node).attr(attr), page.url).href);
  });
  // Turn linked cards into plain links rather than headings inside links.
  main.find(".article-card, .writing-row").each((_, card) => {
    const link = $(card).find("a").first();
    $(card).replaceWith($("<p>").append(link.text(link.find("h2, h3").text())));
  });
  const body = converter.turndown(main.html());
  const target = output(alternate);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `# ${title}\n\nSource: ${canonical}\n\n${body}\n`);
  files.add(target);
}

// A cached build must not keep a reading copy of a removed or unpublished page.
const directory = output("markdown");
for (const file of fs.readdirSync(directory, { recursive: true })) {
  const target = path.join(directory, file);
  if (path.basename(file) === "index.md" && !files.has(target))
    fs.unlinkSync(target);
}

const sections = [...groups].map(
  ([title, links]) => `## ${title}\n\n${links.join("\n")}`,
);
fs.writeFileSync(
  output("llms.txt"),
  [`# ${shortTitle}`, `> ${description}`, ...sections].join("\n\n") + "\n",
);
console.log(`Generated llms.txt and ${files.size} Markdown pages.`);
