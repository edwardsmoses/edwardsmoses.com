import React from "react";
import { useMixpanel } from "gatsby-plugin-mixpanel";
import LagosSkyline from "./LagosSkyline";
import ResponsiveImage from "./responsive-image";

export const HeroWorkWithMe = ({ location }) => {
  const mixpanel = useMixpanel();

  return (
    <div className="home-intro">
      <div className="home-profile">
        <ResponsiveImage
          variant="avatar"
          loading="eager"
          className="home-avatar image-outline"
          src="/assets/edwards_moses_avatar.png"
          width="72"
          height="72"
          alt=""
        />
        <div>
          <h1>Edwards Moses</h1>
          <div className="home-location">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.7" />
            </svg>
            {location}
          </div>
        </div>
        <LagosSkyline />
      </div>

      <p>
        I’m a freelance software consultant. I’ve spent the last decade building
        web and mobile apps with <strong>React</strong> and{" "}
        <strong>React Native</strong>.
      </p>
      <p>
        I’m building <a href="https://userill.dev/">Rill</a> to make an app’s
        behavior as easy to review as its code.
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
    </div>
  );
};
