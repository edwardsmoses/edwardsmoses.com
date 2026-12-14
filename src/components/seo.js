import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Helmet } from "react-helmet";
import { markdownPath, pagePath } from "../lib/public-content";
import images from "../../.cache/responsive-images.json";

const cleanDescription = (value) => value?.replace(/\s+/g, " ").trim();

const absoluteUrl = (siteUrl, value = "/") => {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  return new URL(value, `${siteUrl.replace(/\/$/, "")}/`).toString();
};

const isoDate = (value) => {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

export const Seo = ({
  article,
  collectionItems,
  description,
  image,
  noIndex = false,
  pageType = "WebPage",
  pathname = "/",
  service,
  title,
}) => {
  const {
    site: { siteMetadata },
  } = useStaticQuery(graphql`
    query SeoMetadataQuery {
      site {
        siteMetadata {
          author
          description
          image
          personImage
          jobTitle
          knowsAbout
          location
          sameAs
          shortTitle
          siteUrl
          title
          twitterUsername
        }
      }
    }
  `);

  const siteUrl = siteMetadata.siteUrl.replace(/\/$/, "");
  const route = pagePath(article?.path || pathname);
  const canonicalUrl = absoluteUrl(siteUrl, route);
  const section = article?.topics?.[0] || "Articles";
  const pageTitle = article?.title || title;
  const metaTitle = pageTitle
    ? `${article?.seoTitle || pageTitle} | ${siteMetadata.shortTitle}`
    : siteMetadata.title;
  const metaDescription =
    cleanDescription(
      description || article?.description || article?.metaDescription,
    ) || siteMetadata.description;
  const requestedImage = image || article?.thumbnail || siteMetadata.image;
  const socialImage = /\.svg(?:[?#]|$)/i.test(requestedImage)
    ? siteMetadata.image
    : requestedImage;
  const imageUrl = absoluteUrl(siteUrl, socialImage);
  const preview = images[socialImage];
  const publishedAt = isoDate(article?.date);
  const modifiedAt = isoDate(article?.updated);
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${canonicalUrl}#webpage`;
  const articleId = article ? `${canonicalUrl}#article` : undefined;
  const personImageUrl = absoluteUrl(
    siteUrl,
    siteMetadata.personImage || siteMetadata.image,
  );

  const person = {
    "@type": "Person",
    "@id": personId,
    name: siteMetadata.author,
    url: `${siteUrl}/`,
    image: {
      "@type": "ImageObject",
      url: personImageUrl,
    },
    jobTitle: siteMetadata.jobTitle,
    homeLocation: {
      "@type": "Place",
      name: siteMetadata.location,
    },
    sameAs: siteMetadata.sameAs,
    knowsAbout: siteMetadata.knowsAbout,
  };

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${siteUrl}/`,
    name: siteMetadata.shortTitle,
    description: siteMetadata.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };

  const webpage = {
    "@type": pageType,
    "@id": webpageId,
    url: canonicalUrl,
    name: pageTitle || siteMetadata.title,
    description: metaDescription,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    author: { "@id": personId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
  };

  if (pageType === "ProfilePage" || pageType === "AboutPage") {
    webpage.about = { "@id": personId };
    webpage.mainEntity = { "@id": personId };
  }

  const graph = [person, website, webpage];

  if (service) {
    const serviceId = `${canonicalUrl}#service`;
    webpage.mainEntity = { "@id": serviceId };
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: service,
      url: canonicalUrl,
      description: metaDescription,
      provider: { "@id": personId },
    });
  }

  if (article) {
    webpage.mainEntity = { "@id": articleId };
    graph.push({
      "@type": "BlogPosting",
      "@id": articleId,
      url: canonicalUrl,
      headline: article.title,
      name: article.title,
      articleSection: section,
      keywords: article.topics,
      description: metaDescription,
      image: [imageUrl],
      inLanguage: "en",
      mainEntityOfPage: { "@id": webpageId },
      isPartOf: { "@id": websiteId },
      author: { "@id": personId },
      publisher: { "@id": personId },
      ...(article.steps?.length && {
        hasPart: { "@id": `${canonicalUrl}#guide` },
      }),
      ...(publishedAt ? { datePublished: publishedAt } : {}),
      ...(modifiedAt ? { dateModified: modifiedAt } : {}),
    });
    if (article.steps?.length) {
      graph.push({
        "@type": "HowTo",
        "@id": `${canonicalUrl}#guide`,
        name: article.title,
        description: metaDescription,
        image: imageUrl,
        author: { "@id": personId },
        step: article.steps.map(({ id, name, text }, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name,
          text,
          url: `${canonicalUrl}#${id}`,
        })),
      });
    }
  }

  if (collectionItems?.length) {
    const itemListId = `${canonicalUrl}#items`;
    webpage.mainEntity = { "@id": itemListId };
    graph.push({
      "@type": "ItemList",
      "@id": itemListId,
      numberOfItems: collectionItems.length,
      itemListElement: collectionItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: item.externalLink
          ? absoluteUrl(siteUrl, item.externalLink)
          : absoluteUrl(siteUrl, pagePath(item.path)),
      })),
    });
  }

  if (canonicalUrl !== `${siteUrl}/`) {
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
    ];

    if (article) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: `${siteUrl}/articles/`,
      });
    }

    breadcrumbItems.push({
      "@type": "ListItem",
      position: breadcrumbItems.length + 1,
      name: pageTitle || siteMetadata.shortTitle,
      item: canonicalUrl,
    });

    webpage.breadcrumb = { "@id": `${canonicalUrl}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  return (
    <Helmet htmlAttributes={{ lang: "en" }}>
      <title>{metaTitle}</title>
      {!noIndex && <link rel="canonical" href={canonicalUrl} />}
      {!noIndex && (
        <link
          rel="alternate"
          type="text/markdown"
          href={absoluteUrl(siteUrl, markdownPath(route))}
        />
      )}
      <meta name="description" content={metaDescription} />
      <meta name="author" content={siteMetadata.author} />
      <meta
        name="robots"
        content={noIndex ? "noindex, follow" : "max-image-preview:large"}
      />

      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      {preview && (
        <meta property="og:image:width" content={String(preview.width)} />
      )}
      {preview && (
        <meta property="og:image:height" content={String(preview.height)} />
      )}
      {preview && (
        <meta property="og:image:type" content={`image/${preview.format}`} />
      )}
      <meta
        property="og:image:alt"
        content={pageTitle || siteMetadata.shortTitle}
      />
      <meta property="og:site_name" content={siteMetadata.shortTitle} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteMetadata.twitterUsername} />
      <meta name="twitter:creator" content={siteMetadata.twitterUsername} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta
        name="twitter:image:alt"
        content={pageTitle || siteMetadata.shortTitle}
      />

      {publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {article && (
        <meta property="article:author" content={`${siteUrl}/about/`} />
      )}
      {article && <meta property="article:section" content={section} />}
      {modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}

      {!noIndex && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c")}
        </script>
      )}
    </Helmet>
  );
};
