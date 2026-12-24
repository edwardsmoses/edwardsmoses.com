import React from "react";
import { track } from "../lib/analytics";

export function Newsletter() {
  const [status, setStatus] = React.useState("idle");
  async function subscribe(event) {
    event.preventDefault();
    if (status === "saving") return;
    const form = event.currentTarget;
    const body = new FormData(form);
    body.set("host", window.location.origin + window.location.pathname);
    setStatus("saving");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
        credentials: "omit",
        referrerPolicy: "origin",
        signal: AbortSignal.timeout(15000),
      });
      // Kit also returns HTTP 200 for rejected and quarantined signups.
      if (!response.ok || (await response.json()).status !== "success") {
        throw new Error("Subscription failed");
      }
      setStatus("saved");
      track("newsletter_signup");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section className="notes-signup">
      <h2>Occasional emails</h2>
      <p>
        If you’d like to know when I publish something new, leave your email below.
      </p>
      {status !== "saved" && (
        <form
          name="writing"
          method="post"
          action="https://app.kit.com/forms/10380539/subscriptions"
          onSubmit={subscribe}
        >
          <input
            required
            type="email"
            name="email_address"
            readOnly={status === "saving"}
            aria-label="Email address"
            autoComplete="email"
            placeholder="Your email address"
          />
          <button disabled={status === "saving"}>
            {status === "saving" ? "Subscribing…" : "Subscribe →"}
          </button>
        </form>
      )}
      <div role="status">
        {status === "saved" &&
          "Thanks! Check your inbox to confirm your email address."}
        {status === "error" && (
          <>
            I couldn’t confirm your signup. Please try again or{" "}
            <a
              className="underline"
              href="https://edwards-moses.kit.com/4e54d1684c"
            >
              subscribe on Kit
            </a>
            .
          </>
        )}
      </div>
    </section>
  );
}
