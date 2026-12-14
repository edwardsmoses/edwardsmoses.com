import React from "react";
import { Link } from "gatsby";
import { pagePath } from "../lib/public-content";
import ResponsiveImage from "./responsive-image";

import { useMixpanel } from "gatsby-plugin-mixpanel";

const PostLink = ({ headingLevel: Heading = "h2", post, compact = false }) => {
  const mixpanel = useMixpanel();
  const { frontmatter, excerpt, timeToRead } = post;
  const { title, thumbnail, date, displayDate, path, externalLink } =
    frontmatter;
  const description = frontmatter.metaDescription || excerpt;
  const baseClass = compact ? "writing-row" : "article-card";
  const cardContent = (
    <>
      {thumbnail && (
        <ResponsiveImage
          className={`object-cover w-full shrink-0 image-outline ${baseClass}__image`}
          src={thumbnail}
          variant={compact ? "compact" : "card"}
        />
      )}
      <div className={`${baseClass}__body`}>
        <div>
          <Heading className="m-0 text-xl font-semibold leading-7 text-balance">
            {title}
          </Heading>
          {!compact && description && (
            <p className="article-card__description">{description}</p>
          )}
        </div>
        <div className={`${baseClass}__date`}>
          <time dateTime={date}>{displayDate}</time>
          {compact && !externalLink && timeToRead > 0 && (
            <span>{timeToRead} min read</span>
          )}
        </div>
      </div>
      {compact && (
        <span className="writing-row__arrow" aria-hidden="true">
          {externalLink ? "↗" : "→"}
        </span>
      )}
    </>
  );

  return (
    <article className={baseClass}>
      {externalLink ? (
        <a
          href={externalLink}
          target="_blank"
          rel="noreferrer"
          className={`${baseClass}__link`}
        >
          {cardContent}
        </a>
      ) : (
        <Link
          to={pagePath(path)}
          className={`${baseClass}__link`}
          onClick={() => {
            mixpanel.track("viewedArticle", { articleTitle: title });
          }}
        >
          {cardContent}
        </Link>
      )}
    </article>
  );
};

export default PostLink;
