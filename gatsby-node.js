const path = require(`path`);
const {
  isPublished,
  pagePath,
  relatedArticles,
  topicIndex,
} = require("./src/lib/public-content");
const { prepareImages } = require("./scripts/responsive-images");
const site = require("./site-meta-data.json");

exports.onCreateNode = ({ node, actions }) => {
  if (node.internal.type === "MarkdownRemark") {
    actions.createNodeField({
      node,
      name: "published",
      value: isPublished(node.frontmatter),
    });
  }
};

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemarkFrontmatter {
      draft: Boolean
      seoTitle: String
      topics: [String!]
      steps: [GuideStep!]
      hideFeaturedImage: Boolean
      updated: Date @dateformat
    }
    type GuideStep {
      id: String!
      text: String!
    }
  `);
};

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage, createRedirect } = actions;

  const blogPostTemplate = path.resolve(`src/templates/blogTemplate.js`);

  const result = await graphql(`
    {
      allMarkdownRemark(
        filter: { fields: { published: { eq: true } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          frontmatter {
            externalLink
            path
            title
            topics
            thumbnail
          }
        }
      }
    }
  `);

  // Handle errors
  if (result.errors) {
    reporter.panicOnBuild("Could not load articles", result.errors);
    return;
  }

  const posts = result.data.allMarkdownRemark.nodes.map(
    (node) => node.frontmatter,
  );
  const articles = posts.filter((post) => !post.externalLink);
  const socialImages = await prepareImages([
    site.personImage,
    site.image,
    "/assets/edwards_moses_avatar.png",
    ...posts.map((post) => post.thumbnail),
  ]);
  const seen = new Set();

  const topics = topicIndex(posts);
  createPage({
    path: "/topics/",
    component: path.resolve("src/templates/topics.jsx"),
    context: { topics },
  });
  for (const topic of topics) {
    if (seen.has(topic.path))
      reporter.panicOnBuild("Duplicate topic: " + topic.path);
    seen.add(topic.path);
    createPage({
      path: topic.path,
      component: path.resolve("src/templates/topic.jsx"),
      context: { topic: topic.title, pathname: topic.path },
    });
  }

  posts.forEach((post) => {
    const url = pagePath(post.path);
    if (seen.has(url)) reporter.panicOnBuild(`Duplicate article path ${url}`);
    seen.add(url);

    if (post.externalLink) {
      createRedirect({
        fromPath: post.path,
        toPath: post.externalLink,
        isPermanent: true,
        redirectInBrowser: true,
      });
      return;
    }

    createPage({
      path: url,
      component: blogPostTemplate,
      context: {
        frontmatterPath: post.path,
        related: relatedArticles(post, articles),
        socialImage: socialImages[post.thumbnail],
      },
    });
  });
};
