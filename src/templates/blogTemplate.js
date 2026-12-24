import { track } from "../lib/analytics";
import { Newsletter } from "../components/Newsletter";
import React from "react";
import { graphql, Link } from "gatsby";
import Layout from "../components/layout";
import ResponsiveImage from "../components/responsive-image";
import { Comment } from "../components/comment";
import { Seo } from "../components/seo";
import { InfoBlurb } from "../components/InfoBlurb";

export default function Template({ data, pageContext }) {
  const { excerpt, frontmatter, html, headings } = data.markdownRemark;
  const { related, socialImage } = pageContext;
  const articleDescription = frontmatter.metaDescription || excerpt;
  const steps = frontmatter.steps?.map(({ id, text }) => {
    const heading = headings.find((item) => item.id === id);
    if (!heading)
      throw new Error(`Missing guide heading: ${frontmatter.path}#${id}`);
    return { id, text, name: heading.value };
  });

  const content = React.useRef(null);
  React.useEffect(() => {
    const article = content.current;
    function measure() {
      const { top, height } = article.getBoundingClientRect();
      if (height && top + height * 0.75 <= window.innerHeight) {
        window.removeEventListener("scroll", measure);
        track("article_read_75");
      }
    }
    window.addEventListener("scroll", measure, { passive: true });
    return () => window.removeEventListener("scroll", measure);
  }, [frontmatter.path]);

  const commentBox = React.useRef(null);
  const canvasBox = React.useRef(null);

  React.useEffect(() => {
    const scriptEl = document.createElement("script");
    scriptEl.async = true;
    scriptEl.src = "https://utteranc.es/client.js";
    scriptEl.setAttribute("repo", "edwardsmoses/edwardsmoses.com");
    scriptEl.setAttribute("issue-term", "title");
    scriptEl.setAttribute("id", "utterances");
    scriptEl.setAttribute("theme", "github-light");
    scriptEl.setAttribute("crossorigin", "anonymous");
    const commentContainer = commentBox.current;
    if (!commentContainer) {
      return undefined;
    }

    commentContainer.appendChild(scriptEl);

    return () => scriptEl.remove();
  }, []);

  React.useEffect(() => {
    const scriptEl = document.createElement("script");
    scriptEl.async = true;
    scriptEl.src = "/canvas.js";
    const canvasContainer = canvasBox.current;
    if (!canvasContainer) {
      return undefined;
    }

    canvasContainer.appendChild(scriptEl);

    return () => scriptEl.remove();
  }, []);

  return (
    <Layout>
      <Seo
        article={{ ...frontmatter, steps, description: articleDescription }}
        image={socialImage}
      />
      <div className="blog-post-container">
        <article className="post">
          <div className="blog-post-content-article-date tabular-nums">
            <Link to="/about/" rel="author">
              {data.site.siteMetadata.author}
            </Link>
            {" · "}
            {frontmatter.topics?.[0] || "Articles"}
            {" · "}Published{" "}
            <time dateTime={frontmatter.date}>{frontmatter.displayDate}</time>
            {frontmatter.updated && (
              <>
                {" · "}Updated{" "}
                <time dateTime={frontmatter.updated}>
                  {frontmatter.displayUpdated}
                </time>
              </>
            )}
          </div>
          <h1 className="blog-post-content-article-title text-balance">
            {frontmatter.title}
          </h1>

          {!!frontmatter.thumbnail && !frontmatter.hideFeaturedImage && (
            <div className="post-thumbnail blog-post-content-image image-outline">
              <ResponsiveImage src={frontmatter.thumbnail} />
            </div>
          )}
          {steps?.length > 0 && (
            <details className="guide-steps" id="guide">
              <summary>In this guide</summary>
              <ol>
                {steps.map(({ id, text }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{text}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}
          <div
            className="prose blog-post-content lg:prose-xl dark:prose-invert dark:text-gray-300! blog-post-content-article"
            ref={content}
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {related.length > 0 && (
            <section className="related-reading">
              <h2>Related reading</h2>
              <ul>
                {related.map(({ path, title }) => (
                  <li key={path}>
                    <Link to={path}>{title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <InfoBlurb />
          <Newsletter />
          <div className="commentsWrapper">
            <h2 className="post-title">Comments</h2>
            <Comment commentBox={commentBox} />
          </div>

          <div ref={canvasBox} />
        </article>
      </div>
    </Layout>
  );
}

export const pageQuery = graphql`
  query ($frontmatterPath: String!) {
    site {
      siteMetadata {
        author
      }
    }
    markdownRemark(
      frontmatter: { path: { eq: $frontmatterPath } }
      fields: { published: { eq: true } }
    ) {
      excerpt(pruneLength: 160)
      html
      headings {
        id
        value
      }
      frontmatter {
        topics
        seoTitle
        steps {
          id
          text
        }
        date
        displayDate: date(formatString: "MMMM DD, YYYY")
        updated
        displayUpdated: updated(formatString: "MMMM DD, YYYY")
        path
        title
        thumbnail
        hideFeaturedImage
        metaDescription
      }
    }
  }
`;
