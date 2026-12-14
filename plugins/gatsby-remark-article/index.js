const GithubSlugger = require("github-slugger");
const toString = require("mdast-util-to-string");
const visit = require("unist-util-visit");

// Gatsby exposes these same ids in its headings query.
module.exports = ({ markdownAST }) => {
  const slugger = new GithubSlugger();
  visit(markdownAST, "heading", (heading) => {
    const data = (heading.data ||= {});
    const properties = (data.hProperties ||= {});
    properties.id = slugger.slug(toString(heading));
  });
  visit(markdownAST, "image", (image) => {
    const data = (image.data ||= {});
    const properties = (data.hProperties ||= {});
    properties.loading = "lazy";
    properties.decoding = "async";
  });
};
