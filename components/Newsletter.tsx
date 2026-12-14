"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { useStore } from "./Store";

/** Signup field in the footer. The demo store sends no email, and says so. */
export function Newsletter() {
  const { notify } = useStore();
  const [email, setEmail] = useState("");
  return (
    <form
      className="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        setEmail("");
        notify("Thank you. This demo store doesn’t send emails.");
      }}
    >
      <label htmlFor="newsletter">New weaves, first</label>
      <div>
        <input id="newsletter" type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <button type="submit" aria-label="Sign up">
          <Icon name="right" size={18} />
        </button>
      </div>
    </form>
  );
}
