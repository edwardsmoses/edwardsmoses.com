import React from "react";
import { Seo } from "../components/seo";
import Layout from "../components/layout";
import { Link, graphql } from "gatsby";
import WritingList from "../components/writing-list";

export default function Topic({
  pageContext: { topic, pathname },
  data: {
    allMarkdownRemark: { nodes: posts },
  },
}) {
  return (
    <Layout>
      <Seo
        collectionItems={posts.map((post) => post.frontmatter)}
        title={topic + " articles"}
        description={
          "My writing on " +
          topic +
          ", starting with “" +
          posts[0].frontmatter.title +
          "”."
        }
        pathname={pathname}
        pageType="CollectionPage"
      />
      <div className="writing-archive">
        <h1 className="page-heading">{topic}</h1>
        <div className="archive-tools">
          <Link to="/topics/">← All topics</Link>
          <Link to="/articles/">All articles →</Link>
        </div>
        <WritingList posts={posts} />
      </div>
    </Layout>
  );
}
export const pageQuery = graphql`
  query TopicPageQuery($topic: String!) {
    allMarkdownRemark(
      filter: {
        frontmatter: { topics: { in: [$topic] } }
        fields: { published: { eq: true } }
      }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        id
        frontmatter {
          date
          year: date(formatString: "YYYY")
          displayDate: date(formatString: "MMM D")
          path
          title
          externalLink
        }
      }
    }
  }
`;
