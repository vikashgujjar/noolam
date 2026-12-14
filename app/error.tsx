"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Icon } from "@/components/Icons";

/** Shown if a page fails while rendering. The bag and account are kept in the browser, so nothing is lost. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="page page-narrow">
      <div className="empty" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Something slipped</p>
        <h1 className="title" style={{ fontSize: "clamp(38px, 4.6vw, 70px)" }}>
          A dropped <span className="grad">stitch.</span>
        </h1>
        <p>This page couldn’t load. Your bag, wishlist and account are safe. Try again, or carry on browsing.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 10 }}>
          <button type="button" className="btn btn-maroon btn-sm" onClick={reset}>
            Try again
            <i>
              <Icon name="right" size={17} />
            </i>
          </button>
          <Link href="/" className="btn btn-plain">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
