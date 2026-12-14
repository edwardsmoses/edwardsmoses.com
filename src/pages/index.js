import React from "react";
import { Link, graphql } from "gatsby";
import Layout from "../components/layout";
import PostLink from "../components/post-link";
import { HeroWorkWithMe } from "../components/heroWorkWithMe";
import { Seo } from "../components/seo";
import { MyServices } from "../components/myservices";
import { Testimonials } from "../components/testimonial";
import "../styles/home.scss";

import { useMixpanel } from "gatsby-plugin-mixpanel";

const IndexPage = ({
  data: {
    site: { siteMetadata },
    allMarkdownRemark: { nodes: posts },
  },
}) => {
  const mixpanel = useMixpanel();

  return (
    <Layout home>
      <Seo pageType="ProfilePage" />
      <HeroWorkWithMe location={siteMetadata.location} />

      <section id="articles">
        <div className="home-section-heading">
          <h2>Recent writing</h2>
          <Link
            to="/articles/"
            onClick={() => mixpanel.track("viewedAllArticles")}
          >
            All articles <span aria-hidden="true">→</span>
          </Link>
        </div>
        {posts.map((post) => (
          <PostLink key={post.id} post={post} headingLevel="h3" compact />
        ))}
      </section>

      <MyServices />

      <Testimonials />
    </Layout>
  );
};

export default IndexPage;

export const pageQuery = graphql`
  query indexPageQuery {
    site {
      siteMetadata {
        location
      }
    }
    allMarkdownRemark(
      filter: { fields: { published: { eq: true } } }
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      nodes {
        id
        timeToRead
        frontmatter {
          date
          displayDate: date(formatString: "MMM D, YYYY")
          path
          title
          thumbnail
          externalLink
        }
      }
    }
  }
`;
