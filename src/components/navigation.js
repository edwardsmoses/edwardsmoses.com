import React from "react";
import { OutboundLink } from "gatsby-plugin-google-gtag";
import { Link } from "gatsby";

import { useABTest } from "../hooks/useABTest";
import { WebsiteCopy } from "../copy/copy-constants";
import { useMixpanel } from "gatsby-plugin-mixpanel";

const NavigationBooking = () => {
  const copy = WebsiteCopy.NavigationCallToAction.text_copies;
  const { copyVersion, handleTrackEvent } = useABTest(
    WebsiteCopy.NavigationCallToAction.tracked_events,
  );

  return (
    <OutboundLink
      href="https://calendly.com/edwardsmoses/30min"
      onClick={handleTrackEvent}
      target="_blank"
      rel="noreferrer"
      className="action-link action-link--primary navigation-cta"
    >
      {copy[copyVersion]}
    </OutboundLink>
  );
};

const Navigation = ({ home = false }) => {
  const mixpanel = useMixpanel();

  return (
    <nav className="navigation">
      {home && (
        <Link to="/" className="navigation-link">
          Home
        </Link>
      )}

      <Link to="/articles/" className="navigation-link">
        Articles
      </Link>

      <Link to="/blogroll/" className="navigation-link">
        Reading
      </Link>

      <Link to="/about/" className="navigation-link">
        About
      </Link>

      <OutboundLink
        onClick={() => {
          mixpanel.track("clickedMyPortfolio");
        }}
        href="https://portfolio.edwardsmoses.com/#projects"
        className="navigation-link"
        target="_blank"
        rel="noreferrer"
      >
        Portfolio <span aria-hidden="true">↗</span>
      </OutboundLink>

      {!home && <NavigationBooking />}
    </nav>
  );
};

export default Navigation;
