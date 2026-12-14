"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

/** A small gold button that appears once a long page has been scrolled well down. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > innerHeight * 1.6);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      className="to-top"
      data-on={show}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => {
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
    >
      <Icon name="right" size={20} strokeWidth={2.2} style={{ rotate: "-90deg" }} />
    </button>
  );
}
