import React, { useState } from "react";
import { OutboundLink } from "gatsby-plugin-google-gtag";

import "./css/testimonial.css";
import { useABTest } from "../hooks/useABTest";
import { WebsiteCopy } from "../copy/copy-constants";

const testimonials = [
  {
    content:
      "Anytime a new development challenge arose, Edwards was the one to tackle it. Annotations, custom CRMs, emails, CI/CD, Stripe subscriptions, uber-like queue system, notifications, in-app messaging, PDF generation, etc. He did it all when I couldn't. Your team would be lucky to have Edwards and I urge you to reach out.",
    author: {
      name: "Matt Ruiz",
      role: "Founder, TrouthouseTech",
      link: "https://twitter.com/MatthewZRuiz/status/1549772556835733504",
    },
  },
  {
    size: "compact",
    content:
      "Edwards was great on many levels. Very good and broad skill set, flexibility, communication, and self-management. He was proactively looking for work rather than waiting for the next task and finding better solutions than we anticipated. He was very transparent and updated us about all steps every day so there was never the question of what work has been done. The team was very happy working with him and we can recommend him to any team at any time.",
    author: {
      name: "Max Kuck",
      role: "Product Designer, CitizenTech UG",
      link: "https://www.upwork.com/freelancers/~013da23dfa6724ea97",
    },
  },
  {
    content:
      "I first met Edwards when I joined a startup as a Product Designer to design their learning web app and he was the developer on the team. Working with Edwards was a real pleasure. His communication was always pleasant and clear, which helped him build strong relationships within the the team and with our customers.",
    author: {
      name: "Jerry Ibeawuchi",
      role: "Product Designer, MasterCard",
      link: "https://www.linkedin.com/in/jerry-ibeawuchi/",
    },
  },
  {
    size: "large",
    content:
      "Edwards was a valuable member of the team as a lead engineering developer. His hard work, dedication and skillfulness contributed greatly to serving our customers and users well.",
    author: {
      name: "Segun Aderinto",
      role: "Founder, Learnflo",
      link: "https://www.linkedin.com/in/segun-aderinto-mcpn-a4b1b767/",
    },
  },
  {
    content:
      "Edwards is very professional. One of the best coders we hired to help us out with a project that needed a lot of help. He gave us detailed documentations and walk through for every milestone of the project. Very communicative and I will 100 percent recommend Edwards!",
    author: {
      name: "Maeda Hanafi",
      role: "Engineer, Appsmith",
      link: "https://www.upwork.com/freelancers/~013da23dfa6724ea97?viewMode=1",
    },
  },
  {
    content:
      "I worked with Edwards for more than 4 years, on so many projects ranging from educational web apps, supply chain apps to networking. He has delivered a very commendable job, specifically paying detailed attention to software design and project directions.",
    author: {
      name: "Nureni Awayewaserere",
      role: "CEO, RedoxCorp",
      link: "https://www.linkedin.com/in/zhul-nuraen-awayewaserere-4910b988/",
    },
  },
];

const Testimonial = ({ content, author, active, size }) => (
  <figure className="client-quote" aria-hidden={!active}>
    <blockquote data-size={size}>{content}</blockquote>
    <figcaption>
      <a
        href={author.link}
        target="_blank"
        rel="noreferrer"
        tabIndex={active ? 0 : -1}
      >
        {author.name} <span aria-hidden="true">↗</span>
      </a>
      <span>{author.role}</span>
    </figcaption>
  </figure>
);

export const SelectedTestimonial = () => (
  <section id="testimonials" aria-label="Client testimonial">
    <Testimonial {...testimonials[1]} active />
  </section>
);

export const Testimonials = () => {
  const { text_copies, tracked_events } = WebsiteCopy.TestimonialCallToAction;
  const { copyVersion, handleTrackEvent } = useABTest(tracked_events);
  const [track, setTrack] = useState(null);
  const [current, setCurrent] = useState(0);
  const last = testimonials.length - 1;

  function move(step) {
    const target = current + step;
    if (!track || target < 0 || target > last) return;
    track.scrollTo({
      left: target * track.clientWidth,
    });
  }

  function handleKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function handleScroll({ currentTarget }) {
    const index = Math.round(
      currentTarget.scrollLeft / currentTarget.clientWidth,
    );
    setCurrent(Math.max(0, Math.min(index, last)));
  }

  return (
    <section
      className="testimonials"
      id="testimonials"
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
    >
      <div className="home-section-heading">
        <h2 id="testimonials-heading">What clients say</h2>
        <div className="testimonial-controls">
          <button
            type="button"
            aria-label="Previous testimonial"
            disabled={!track}
            aria-disabled={!track || current === 0}
            onKeyDown={handleKeyDown}
            onClick={() => move(-1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>
          </button>
          <span role="status" aria-atomic="true">
            <span aria-hidden="true">
              {current + 1} / {testimonials.length}
            </span>
            <span className="sr-only">
              {current + 1} of {testimonials.length},{" "}
              {testimonials[current].author.name}
            </span>
          </span>
          <button
            type="button"
            aria-label="Next testimonial"
            disabled={!track}
            aria-disabled={!track || current === last}
            onKeyDown={handleKeyDown}
            onClick={() => move(1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div className="testimonial-track" ref={setTrack} onScroll={handleScroll}>
        {testimonials.map((quote, index) => (
          <Testimonial
            key={quote.author.name}
            {...quote}
            active={current === index}
          />
        ))}
      </div>
      <div className="testimonial-links">
        <OutboundLink
          href="https://calendly.com/edwardsmoses/30min"
          target="_blank"
          rel="noreferrer"
          onClick={handleTrackEvent}
        >
          <span aria-hidden="true">↗</span> {text_copies[copyVersion]}
        </OutboundLink>
        <OutboundLink
          href="https://portfolio.edwardsmoses.com/#projects"
          target="_blank"
          rel="noreferrer"
        >
          <span aria-hidden="true">↗</span> View portfolio
        </OutboundLink>
      </div>
    </section>
  );
};
