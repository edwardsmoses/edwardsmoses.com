import React from "react";
import { Link } from "gatsby";
import { pagePath } from "../lib/public-content";
import { useMixpanel } from "gatsby-plugin-mixpanel";

export default function PostLink({ post }) {
  const mixpanel = useMixpanel();
  const { date, displayDate, path, title, externalLink } = post.frontmatter;
  const content = (
    <>
      <time dateTime={date}>{displayDate}</time>
      <span>
        {title}
        {externalLink && " ↗"}
      </span>
    </>
  );
  return (
    <li className="writing-row">
      {externalLink ? (
        <a href={externalLink} target="_blank" rel="noreferrer">
          {content}
        </a>
      ) : (
        <Link
          to={pagePath(path)}
          onClick={() =>
            mixpanel.track("viewedArticle", { articleTitle: title })
          }
        >
          {content}
        </Link>
      )}
    </li>
  );
}
