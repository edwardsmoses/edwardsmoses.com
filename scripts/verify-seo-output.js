const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { load } = require("cheerio");
const matter = require("gray-matter");
const site = require("../site-meta-data.json");
const {
  isPublished,
  markdownPath,
  pagePath,
  topicIndex,
} = require("../src/lib/public-content");
const { output, read, sitemapPages } = require("./public-pages");

const origin = site.siteUrl;
const staticPages = {
  "/": "ProfilePage",
  "/about/": "AboutPage",
  "/articles/": "CollectionPage",
  "/blogroll/": "CollectionPage",
  "/contact/": "ContactPage",
  "/process/": "WebPage",
  "/projects/": "CollectionPage",
};

const source = path.join(__dirname, "../_data/blog");
const posts = fs
  .readdirSync(source)
  .filter((file) => file.endsWith(".md"))
  .map((file) => matter.read(path.join(source, file)).data)
  .filter(isPublished)
  .sort((a, b) => new Date(b.date) - new Date(a.date));
const topics = topicIndex(posts);
staticPages["/topics/"] = "CollectionPage";
for (const topic of topics) staticPages[topic.path] = "CollectionPage";
const articles = new Map(
  posts
    .filter((post) => !post.externalLink)
    .map((post) => [pagePath(post.path), post]),
);
const pages = sitemapPages();
const expected = [...Object.keys(staticPages), ...articles.keys()];
assert.deepEqual(
  pages.map((page) => page.path).sort(),
  expected.sort(),
  "Unexpected sitemap coverage",
);
assert.equal(isPublished({ ...posts[0], draft: true }), false);
assert.equal(isPublished({}), false);
assert.equal(pagePath("/useRouter"), "/userouter/");

const discovery = read("llms.txt");
const markdownLinks = [...discovery.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(
  (match) => match[1],
);
assert.deepEqual(
  markdownLinks.sort(),
  pages.flatMap((page) => [page.url, origin + markdownPath(page.path)]).sort(),
  "llms.txt links",
);
assert(
  read("robots.txt").includes("Sitemap: " + origin + "/sitemap-index.xml"),
);
assert(read("robots.txt").includes("Disallow: /admin"));
const netlify = fs.readFileSync(
  path.join(__dirname, "../netlify.toml"),
  "utf8",
);
const headers = netlify.split("[[headers]]").slice(1);
for (const route of ["/markdown/*", "/offline-plugin-app-shell-fallback/*"]) {
  const rule = headers.find((entry) => entry.includes('for = "' + route + '"'));
  assert(rule?.includes('X-Robots-Tag = "noindex"'), route + ": noindex");
  if (route === "/markdown/*")
    assert(rule.includes('Content-Type = "text/markdown; charset=utf-8"'));
}
assert(read("sitemap-index.xml").includes(origin + "/sitemap-0.xml"));
assert(!/<changefreq>|<priority>/.test(read("sitemap-0.xml")));

const titles = new Set();
const descriptions = new Set();
const inbound = new Map(expected.map((route) => [route, new Set()]));
const anchors = new Map();
const fragments = [];
let guides = 0;

function checkAsset(value, route) {
  const url = new URL(value, origin);
  assert.equal(url.protocol, "https:", route + ": " + value);
  if (url.origin !== origin) return;
  const file = output(decodeURIComponent(url.pathname));
  assert(
    fs.existsSync(file) && fs.statSync(file).isFile(),
    route + " references missing " + value,
  );
}

for (const { url, path: route, lastmod } of pages) {
  assert.equal(route, route.toLowerCase(), "Netlify redirects " + route);
  const $ = load(read(route, "index.html"));
  function one(selector) {
    const result = $(selector);
    assert.equal(
      result.length,
      1,
      route + " must have exactly one " + selector,
    );
    return result;
  }
  function meta(key) {
    const value = one(
      'head meta[name="' + key + '"], head meta[property="' + key + '"]',
    ).attr("content");
    assert(value?.trim(), route + " missing " + key);
    return value;
  }
  const title = one("head title").text();
  const description = meta("description");
  const heading = one("main h1").text().trim().replace(/\s+/g, " ");
  assert(heading && title && $("h1").length === 1, route + ": page heading");
  assert(
    !titles.has(title) && !descriptions.has(description),
    route + ": duplicate metadata",
  );
  titles.add(title);
  descriptions.add(description);
  assert.equal(one("html").attr("lang"), "en");
  one('script[type="application/ld+json"]');
  assert.equal(one('link[rel="canonical"]').attr("href"), url);
  assert.equal(
    one('link[rel="alternate"][type="text/markdown"]').attr("href"),
    origin + markdownPath(route),
  );
  const markdown = read(markdownPath(route));
  assert(
    markdown.startsWith("# " + heading + "\n\nSource: " + url + "\n\n"),
    route + ": Markdown heading and canonical URL",
  );
  assert(
    !markdown.includes("](/") && !markdown.includes("## Comments\n"),
    route + ": unconverted Markdown",
  );
  assert.equal(meta("robots"), "max-image-preview:large");
  assert.equal(meta("og:url"), url);
  assert.equal(meta("og:title"), title);
  assert.equal(meta("og:description"), description);
  assert.equal(meta("twitter:title"), title);
  assert.equal(meta("twitter:description"), description);
  assert.equal(meta("twitter:card"), "summary_large_image");
  assert.equal(meta("twitter:site"), site.twitterUsername);
  const image = meta("og:image");
  assert.equal(meta("twitter:image"), image);
  assert(image.startsWith("https://") && !image.includes(origin + "/https://"));
  checkAsset(image, route);
  if (new URL(image).origin === origin) {
    assert(Number(meta("og:image:width")) > 0);
    assert(Number(meta("og:image:height")) > 0);
    assert.match(meta("og:image:type"), /^image\/(jpeg|png|webp)$/);
  }

  const data = JSON.parse(
    one('head script[type="application/ld+json"]').html(),
  );
  assert.equal(data["@context"], "https://schema.org");
  const graph = data["@graph"];
  const find = (type) => graph.find((node) => node["@type"] === type);
  const page = find(staticPages[route] || "WebPage");
  assert.equal(page?.url, url, route);
  assert.equal(page.description, description);
  assert.equal(page.primaryImageOfPage.url, image);
  assert.equal(find("Person").name, site.author);
  assert.equal(find("WebSite").publisher["@id"], find("Person")["@id"]);
  assert.equal(page.isPartOf["@id"], find("WebSite")["@id"]);
  if (route === "/process/")
    assert.equal(find("Service").provider["@id"], find("Person")["@id"]);
  if (route !== "/") {
    const trail = find("BreadcrumbList");
    assert.equal(page.breadcrumb["@id"], trail["@id"]);
    const parents = articles.has(route)
      ? [origin + "/", origin + "/articles/"]
      : [origin + "/"];
    assert.deepEqual(
      trail.itemListElement.map((item) => item.item),
      [...parents, url],
    );
  }

  const post = articles.get(route);
  assert.equal(meta("og:type"), post ? "article" : "website");
  if (post) {
    const schema = find("BlogPosting");
    assert.equal(page.mainEntity["@id"], schema["@id"]);
    assert.equal(schema.author["@id"], find("Person")["@id"]);
    assert.equal(schema.publisher["@id"], find("Person")["@id"]);
    assert.equal(schema.mainEntityOfPage["@id"], page["@id"]);
    assert.equal(schema.headline, heading);
    assert.equal(heading, post.title.trim().replace(/\s+/g, " "));
    assert.equal(
      title,
      (post.seoTitle || post.title) + " | " + site.shortTitle,
    );
    assert.equal(schema.description, description);
    assert.equal(schema.image[0], image);
    assert.equal(
      meta("article:author"),
      new URL(one('main [rel="author"]').attr("href"), url).href,
    );
    assert.equal(schema.articleSection, meta("article:section"));
    assert(
      $(".blog-post-content-article-date")
        .text()
        .includes(schema.articleSection),
    );
    const published = new Date(post.date).toISOString();
    const updated = post.updated
      ? new Date(post.updated).toISOString()
      : undefined;
    assert.equal(schema.datePublished, published, route);
    assert.equal(schema.dateModified, updated, route);
    assert.equal(meta("article:published_time"), published);
    if (updated) {
      assert(updated >= published, route);
      assert.equal(meta("article:modified_time"), updated);
    } else assert.equal($('meta[property="article:modified_time"]').length, 0);
    const visible = $(".blog-post-content-article-date time")
      .map((_, el) => new Date($(el).attr("datetime")).toISOString())
      .get();
    assert.deepEqual(visible, [published, updated].filter(Boolean), route);
    assert.equal(lastmod, updated || published, route + ": sitemap lastmod");
    assert.equal(
      $(".post-thumbnail img").length,
      post.thumbnail && !post.hideFeaturedImage ? 1 : 0,
      route,
    );
    const howTo = find("HowTo");
    assert.equal(Boolean(howTo), Boolean(post.steps?.length));
    if (howTo) {
      guides++;
      const links = $(".guide-steps a");
      assert(
        howTo.step.length >= 3 && links.length === howTo.step.length,
        route,
      );
      howTo.step.forEach((step, index) => {
        const link = links.eq(index);
        const fragment = link.attr("href");
        assert.equal(step.position, index + 1);
        assert.equal(step.url, url + fragment);
        assert.equal(step.text, link.text());
        assert.equal(step.name, one(".blog-post-content " + fragment).text());
        assert(markdown.includes(step.url));
      });
    }
  }
  if (staticPages[route] === "CollectionPage") {
    const selectors = {
      "/topics/": ".topic-index a",
      "/articles/": ".writing-row a",
      ...Object.fromEntries(
        topics.map((topic) => [topic.path, ".writing-row a"]),
      ),
      "/projects/": "main h2 a",
      "/blogroll/": ".reading-card__link",
    };
    const urls = $(selectors[route])
      .map((_, el) => new URL($(el).attr("href"), url).href)
      .get();
    assert.deepEqual(
      find("ItemList").itemListElement.map((item) => new URL(item.url).href),
      urls,
      route,
    );
  }
  anchors.set(
    route,
    new Set(
      $("[id]")
        .map((_, el) => el.attribs.id)
        .get(),
    ),
  );
  for (const el of $("a[href]")) {
    const target = new URL($(el).attr("href"), url);
    if (target.origin !== origin) continue;
    if (target.pathname.startsWith("/assets/")) {
      checkAsset(target.href, route);
      continue;
    }
    assert(inbound.has(target.pathname), route + " links to " + target.href);
    if (target.hash) fragments.push(target);
    if (target.pathname !== route && $(el).closest("main").length)
      inbound.get(target.pathname).add(route);
  }
  for (const img of $("img")) {
    checkAsset($(img).attr("src"), route);
    if ($(img).attr("srcset")) {
      assert(
        Number($(img).attr("width")) > 0 && Number($(img).attr("height")) > 0,
        route,
      );
      assert($(img).attr("sizes"), route);
    }
    for (const candidate of ($(img).attr("srcset") || "")
      .split(",")
      .filter(Boolean)) {
      checkAsset(candidate.trim().split(/\s+/)[0], route);
    }
  }
}
for (const url of fragments)
  assert(
    anchors.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))),
    "Missing heading " + url.href,
  );
for (const [target, sources] of inbound) {
  assert(sources.size, "No main content links to " + target);
}
const isolated = [...articles.keys()].filter(
  (route) =>
    inbound.get(route).size === 1 && inbound.get(route).has("/articles/"),
);
console.log(
  articles.size +
    " articles, " +
    guides +
    " step-by-step guides. Articles linked only from the index: " +
    isolated.length,
);

for (const file of ["404.html", "404/index.html", "admin/index.html"]) {
  const $ = load(read(file));
  assert.match($("meta[name=robots]").attr("content"), /noindex/);
  assert.equal(
    $('script[type="application/ld+json"], link[rel=alternate]').length,
    0,
  );
}
const redirects = read("_redirects")
  .split("\n")
  .map((line) => line.trim().split(/\s+/));
for (const post of posts.filter((post) => post.externalLink)) {
  assert(
    redirects.some(
      ([from, to, status]) =>
        from === post.path && to === post.externalLink && status === "301",
    ),
  );
  assert(!fs.existsSync(output(post.path, "index.html")));
}

const home = read("index.html");
assert(
  home.includes("G-KPS455BYW5") &&
    !home.includes("UA-86119661-11") &&
    !home.includes("5392885394"),
);
assert.equal(load(home)("head title").text(), site.title);
const socialImage = (route) =>
  load(read(route, "index.html"))('meta[property="og:image"]').attr("content");
assert.equal(socialImage("/"), origin + site.image);
assert.equal(
  socialImage("/behind-the-scenes-working-with-me-as-my-client/"),
  origin + site.image,
);
assert.equal(
  socialImage("/personal-git-alias-faster-git-workflow/"),
  "https://miro.medium.com/max/1400/1*oMC83-7fB27k1tTMxDfRaQ.png",
);
assert.equal(
  socialImage("/implementing-2fa-totp-with-remix/"),
  origin + "/assets/totp/edwardsmoses.com_pexels-zulfugarkarimov-33440144.jpg",
);
const rex = load(read("how-i-use-rex-with-codex/index.html"));
assert.equal(
  rex('img[src="/assets/rex-superlogical-screenshot.webp"]').length,
  1,
);
assert.equal(rex('img[src="/assets/rex-superlogical-card.png"]').length, 0);
assert.equal(
  socialImage("/how-i-use-rex-with-codex/"),
  origin + "/assets/rex-superlogical-card.png",
);
const index = load(read("topics/index.html"));
assert.equal(index(".topic-index a").length, topics.length);
for (const topic of topics) {
  const page = load(read(topic.path, "index.html"));
  assert.equal(
    page(".writing-row").length,
    posts.filter((p) => p.topics?.includes(topic.title)).length,
    topic.title,
  );
}
const cards = load(home);
const archive = load(read("articles/index.html"));
assert.deepEqual(
  cards(".writing-row a span")
    .map((_, el) => cards(el).text().replace(/ ↗$/, ""))
    .get(),
  posts.slice(0, 9).map((post) => post.title),
);
assert.equal(archive(".writing-row").length, posts.length);
assert.equal(archive(".writing-row img").length, 0);
assert.equal(
  archive(".writing-list").length,
  new Set(posts.map((post) => new Date(post.date).getUTCFullYear())).size,
);
assert.equal(cards("#testimonials blockquote").length, 1);
assert.match(cards(".home-intro").text(), /founding team at Parry/);
assert.deepEqual(
  cards("main > section")
    .map((_, el) => el.attribs.id || el.attribs.class)
    .get(),
  ["notes-signup", "articles", "my-services", "testimonials"],
);
assert(
  read("markdown/implementing-2fa-totp-with-remix/index.md").includes(
    "npx create-react-router@latest totp-demo",
  ),
);
console.log(
  "SEO checks passed for " + pages.length + " HTML and Markdown pairs.",
);

for (const route of ["/", "/articles/", ...articles.keys()]) {
  const $ = load(read(route, "index.html"));
  const form = $('form[name="writing"][method="post"]');
  assert.equal(form.length, 1, route);
  assert.equal(
    form.find('input[type="email"][name="email_address"][required]').length,
    1,
    route,
  );
  assert.equal(
    form.attr("action"),
    "https://app.kit.com/forms/10380539/subscriptions",
    route,
  );
  if (articles.has(route)) {
    assert.equal($("#info").nextAll(".commentsWrapper").length, 1, route);
  }
}
