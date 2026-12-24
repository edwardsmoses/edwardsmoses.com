import React from "react";
import PostLink from "./post-link";

export default function WritingList({ posts }) {
  const years = new Map();
  for (const post of posts) {
    const { year } = post.frontmatter;
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(post);
  }
  return (
    <>
      {" "}
      {[...years].map(([year, entries]) => (
        <section key={year}>
          <h2>{year}</h2>
          <ul className="writing-list">
            {entries.map((post) => (
              <PostLink key={post.id} post={post} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
