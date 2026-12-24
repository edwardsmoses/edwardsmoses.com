import React from "react";
import { Seo } from "../components/seo";
import Layout from "../components/layout";
import { Link, graphql } from "gatsby";
import WritingList from "../components/writing-list";
import { Newsletter } from "../components/Newsletter";

export default function Articles({
  data: {
    allMarkdownRemark: { nodes: posts },
  },
}) {
  return (
    <Layout>
      <Seo
        collectionItems={posts.map((post) => post.frontmatter)}
        title="Articles on building software, React and React Native"
        description="Notes on building web and mobile apps, working with Codex, freelancing and what I’ve learnt along the way."
        pathname="/articles/"
        pageType="CollectionPage"
      />
      <div className="writing-archive">
        <h1 className="page-heading">Articles</h1>
        <div className="archive-tools">
          <Link to="/topics/">Browse by topic →</Link>
          <Link to="/blogroll/">What I’m reading →</Link>
        </div>
        <WritingList posts={posts} />
        <Newsletter />
      </div>
    </Layout>
  );
}
export const pageQuery = graphql`
  query ArticlesPageQuery {
    allMarkdownRemark(
      filter: { fields: { published: { eq: true } } }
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
