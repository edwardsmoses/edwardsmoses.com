import React from "react";
import LagosSkyline from "./LagosSkyline";
import ResponsiveImage from "./responsive-image";

export const HeroWorkWithMe = ({ location }) => {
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
        I’ve spent the last decade building apps with <strong>React</strong> and{" "}
        <strong>React Native</strong>. I worked with the founding team at{" "}
        <a href="https://portfolio.edwardsmoses.com/projects/parry/">Parry</a>{" "}
        on the web and mobile apps. These days, I split my time between{" "}
        <a href="#my-services">client work</a> and building{" "}
        <a href="https://userill.dev/">Rill</a>.
      </p>
    </div>
  );
};
