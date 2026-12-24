import React from "react";
import { track } from "../lib/analytics";

const booking = "https://calendly.com/edwardsmoses/30min";
export function Booking() {
  const dialog = React.useRef(null);
  const frame = React.useRef(null);
  React.useEffect(() => {
    const modal = dialog.current;
    if (!modal.showModal) return;
    function open(event) {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        modal.open
      )
        return;
      const link = event.target.closest("a");
      if (link?.href !== booking) return;
      event.preventDefault();
      frame.current.src =
        booking + "?embed_domain=" + location.hostname + "&embed_type=Inline";
      modal.showModal();
    }
    function scheduled(event) {
      if (
        modal.open &&
        event.origin === "https://calendly.com" &&
        event.source === frame.current.contentWindow &&
        event.data?.event === "calendly.event_scheduled"
      ) {
        track("call_booked");
      }
    }
    document.addEventListener("click", open, true);
    window.addEventListener("message", scheduled);
    return () => {
      document.removeEventListener("click", open, true);
      window.removeEventListener("message", scheduled);
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="booking-dialog"
      aria-label="Book a call"
      onClose={() => frame.current.removeAttribute("src")}
    >
      <div>
        <a href={booking} target="_blank" rel="noreferrer">
          Open in Calendly ↗
        </a>
        <button type="button" onClick={() => dialog.current.close()}>
          Close
        </button>
      </div>
      <iframe ref={frame} title="Choose a time for a call" />
    </dialog>
  );
}
