export function track(name, details = {}) {
  window.gtag?.("event", name, {
    send_to: "G-KPS455BYW5",
    source_path: window.location.pathname,
    ...details,
  });
}

export function trackLink(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const { protocol, hostname, pathname } = link;
  const placement = link.closest(
    "section[id], header, footer, .related-reading, .blog-post-content, .home-intro",
  );
  const details = {
    placement:
      placement?.id ||
      placement?.classList[0] ||
      placement?.localName ||
      "body",
  };
  if (protocol === "mailto:") track("email_click", details);
  else if (hostname === "calendly.com") track("book_call_click", details);
  else if (hostname === "portfolio.edwardsmoses.com")
    track("portfolio_click", { ...details, destination_path: pathname });
  else if (hostname === "userill.dev") track("rill_click", details);
  else if (
    hostname === window.location.hostname &&
    pathname !== window.location.pathname &&
    link.closest(".related-reading, .blog-post-content")
  )
    track("related_article_click", { ...details, destination_path: pathname });
}
