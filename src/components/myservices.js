import { useMixpanel } from "gatsby-plugin-mixpanel";
import React from "react";
import { Link } from "gatsby";

export const MyServices = () => {
  const mixpanel = useMixpanel();
  return (
    <section id="my-services">
      <h2>Working with me</h2>
      <p>
        We start with <Link to="/process/">one paid week together</Link>. Say
        you’ve built a prototype, and people can sign up, but they can’t pay you
        yet. We could spend that week{" "}
        <Link to="/guide-to-accepting-payments-with-stripe-in-remix-run/">
          getting Stripe subscriptions working
        </Link>
        .
      </p>
      <p>
        At the end of the week, I’ll walk you through what’s working and what’s
        left to do. We can then decide if we’d like to keep working together.
      </p>
      <div className="home-contact">
        <a href="mailto:hi@edwardsmoses.com">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          hi@edwardsmoses.com
        </a>
        <a
          href="https://calendly.com/edwardsmoses/30min"
          target="_blank"
          rel="noreferrer"
          onClick={() => mixpanel.track("bookCallClicked", { source: "home" })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M7 3v4m10-4v4M3 10h18" />
          </svg>
          Book a call
        </a>
      </div>
    </section>
  );
};
