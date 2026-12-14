// Shared by Gatsby's build hooks, page components and output checks.
function pagePath(path) {
  // Netlify permanently redirects mixed-case HTML paths to lowercase.
  return path === "/"
    ? "/"
    : `/${path.toLowerCase().replace(/^\/+|\/+$/g, "")}/`;
}

function markdownPath(path) {
  return `/markdown${pagePath(path)}index.md`;
}

function isPublished(post) {
  return Boolean(
    post?.template === "BlogPost" &&
    !post.draft &&
    post.title?.trim() &&
    post.date &&
    Number.isFinite(Date.parse(post.date)) &&
    /^\/[\w-]+(?:\/[\w-]+)*\/?$/.test(post.path),
  );
}

// Pick the closest older and newer posts in the same section first.
function relatedArticles(post, articles) {
  const related = new Set();
  for (const topic of post.topics || []) {
    const group = articles.filter((entry) => entry.topics?.includes(topic));
    const index = group.indexOf(post);
    for (const other of [group[index - 1], group[index + 1]]) {
      if (other) related.add(other);
    }
  }
  return [...related].slice(0, 2).map(({ path, title }) => ({
    path: pagePath(path),
    title,
  }));
}

module.exports = { isPublished, markdownPath, pagePath, relatedArticles };
