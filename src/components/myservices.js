import React from "react";
import { Link } from "gatsby";

export const MyServices = () => (
  <section id="my-services">
    <h2>Working with me</h2>
    <p>
      I help founders turn prototypes into working apps and join existing teams
      when they need an extra developer. That might mean{" "}
      <Link to="/guide-to-accepting-payments-with-stripe-in-remix-run/">
        adding Stripe payments
      </Link>
      , fixing a sign-in flow, or getting an app through review.
    </p>
    <p>
      We start with <Link to="/process/">one paid week together</Link> before
      deciding on a longer project.
    </p>
  </section>
);
