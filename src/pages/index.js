import { Newsletter } from "../components/Newsletter";
import React from "react";
import { Link, graphql } from "gatsby";
import Layout from "../components/layout";
import PostLink from "../components/post-link";
import { HeroWorkWithMe } from "../components/heroWorkWithMe";
import { Seo } from "../components/seo";
import { MyServices } from "../components/myservices";
import { SelectedTestimonial } from "../components/testimonial";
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

      <Newsletter />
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
        <ul className="writing-list">
          {posts.map((post) => (
            <PostLink key={post.id} post={post} />
          ))}
        </ul>
      </section>

      <MyServices />
      <SelectedTestimonial />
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
      limit: 9
    ) {
      nodes {
        id
        frontmatter {
          date
          displayDate: date(formatString: "MMM D, YYYY")
          path
          title
          externalLink
        }
      }
    }
  }
`;
