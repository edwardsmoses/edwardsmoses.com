import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import { Seo } from "../components/seo";
export default function Topics({ pageContext: { topics } }) {
  return (
    <Layout>
      <Seo
        title="Topics"
        description="Browse my writing by subject, from React Native and developer tools to working with Codex and my year in review."
        pathname="/topics/"
        pageType="CollectionPage"
        collectionItems={topics}
      />
      <div className="writing-archive">
        <h1 className="page-heading">Topics</h1>
        <Link to="/articles/">← All articles</Link>
        <ul className="topic-index">
          {topics.map(({ title, count, path }) => (
            <li key={path}>
              <Link to={path}>
                {title}
                <span>
                  {count} {count === 1 ? "article" : "articles"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
