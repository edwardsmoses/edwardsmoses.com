import { Booking } from "./Booking";
import { trackLink } from "../lib/analytics";
import React from "react";
import { Link } from "gatsby";

import Footer from "./footer";
import Navigation from "./navigation";
import ResponsiveImage from "./responsive-image";
import ThemeChanger from "./themeChanger";
import "prismjs/themes/prism-okaidia.css";

const Layout = ({ children, home = false }) => (
  <div
    onClickCapture={trackLink}
    className={home ? "site-wrapper home" : "site-wrapper"}
  >
    <header className={home ? "home-header" : "site-header"}>
      {!home && (
        <Link to="/" className="site-title" aria-label="Edwards Moses — home">
          <ResponsiveImage
            variant="avatar"
            loading="eager"
            className="image-outline"
            src="/assets/edwards_moses_avatar.png"
            alt=""
            width="48"
            height="48"
          />
          Edwards Moses
        </Link>
      )}
      <Navigation home={home} />
      <ThemeChanger />
    </header>
    <main>{children}</main>
    <Footer />
    <Booking />
  </div>
);

export default Layout;
