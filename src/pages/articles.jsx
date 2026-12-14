import React from "react";
import { Seo } from "../components/seo";
import Layout from "../components/layout";
import { Link, graphql } from "gatsby";

import PostLink from "../components/post-link";

const Articles = ({
  data: {
    allMarkdownRemark: { edges },
  },
}) => {
  const Posts = edges.map(({ node }) => <PostLink key={node.id} post={node} />);

  return (
    <>
      <Layout>
        <Seo
          collectionItems={edges.map((edge) => edge.node.frontmatter)}
          title="React, React Native & Full-Stack Articles"
          description="Practical guides on React, React Native, Remix, Firebase, Stripe, and shipping production software — written by Edwards Moses."
          pathname="/articles/"
          pageType="CollectionPage"
        />

        <h1 className="page-heading">
          All <i>Articles</i>
        </h1>

        <div className="collection-note">
          For articles by other people, see{" "}
          <Link
            to="/blogroll/"
            className="font-semibold underline decoration-current/30 underline-offset-4 transition-colors"
          >
            my reading list
          </Link>
          .
        </div>

        <div className="relative">
          <div className="articles-grid grid gap-7 mx-auto md:grid-cols-2 lg:grid-cols-3">
            {Posts}
          </div>
        </div>
      </Layout>
    </>
  );
};

export const pageQuery = graphql`
  query ArticlesPageQuery {
    allMarkdownRemark(
      filter: { fields: { published: { eq: true } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          id
          excerpt(pruneLength: 250)
          frontmatter {
            date
            displayDate: date(formatString: "MMMM DD, YYYY")
            path
            title
            thumbnail
            metaDescription
            externalLink
          }
        }
      }
    }
  }
`;

export default Articles;
