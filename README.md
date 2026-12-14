[![Netlify Status](https://api.netlify.com/api/v1/badges/ee98cedc-e8e6-47c0-9941-f553fdf5f213/deploy-status)](https://app.netlify.com/sites/reverent-mclean-515d69/deploys)

# [Edwards Moses](https://edwardsmoses.com)

## Publishing with Gatsby and Decap CMS

Use Node 24 and the locked Yarn dependencies. Netlify runs the same build and
output checks as the local workflow.

```sh
yarn install --frozen-lockfile
npm run build
npm run test:seo
```

### Writing a post

- Place posts in `_data/blog/`. Include `template: BlogPost`, a unique `path`,
  `date`, and `title`. Keep published paths stable. Use lowercase page URLs
  with a trailing slash to match Netlify. Preserve asset filename case.
- Set `draft: true` on unfinished posts. A complete post without that flag is
  published when the site builds. Keep confidential notes and assets outside
  the repository. Files in `static/` are copied even if a post is a draft.
- Write a `metaDescription` that matches what the reader will find. Use
  `seoTitle` when the full headline needs a shorter search and sharing title.
  Add `updated` only for a substantive revision.
- List topics in order of relevance. The first appears in the byline,
  structured data and `llms.txt`. Shared topics connect neighboring articles
  in the related reading section.
- Use `thumbnail` for the article cover and sharing image. For a card-only
  image set `hideFeaturedImage: true`. A local PNG or JPEG in `static/assets/`
  gets responsive versions at build time.
- For a walkthrough, add at least three ordered `steps` with an existing
  heading ID and a short action for each. See the
  [Firestore guide](_data/blog/2024-03-24-updated-guide-on-setting-up-automated-backups-for-cloud-firestore.md).
  The same list drives the jump links and HowTo markup.
- Use `externalLink` for writing hosted elsewhere. Gatsby creates a permanent
  redirect and links the listing to the external article.

### Adding a public page

Use the shared `Seo` component, one H1 inside `main`, and at least one link
from another page’s content. Add the expected page type to
[`scripts/verify-seo-output.js`](scripts/verify-seo-output.js). Keep collection
metadata in the same order as its visible links.

The build reads the generated sitemap and HTML to write `/llms.txt` and
`/markdown/<path>/index.md`. Each reading copy links back to the canonical HTML.
Netlify serves those copies with a `noindex` header. After deployment, check
the live HTML, alternate URLs, redirects and headers, then use Search Console
to track indexing, impressions and clicks by page.
