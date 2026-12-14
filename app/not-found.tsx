import Link from "next/link";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="page page-narrow">
      <div className="empty" style={{ paddingTop: 40 }}>
        <p className="eyebrow">Error 404</p>
        <h1 className="title" style={{ fontSize: "clamp(40px, 5vw, 76px)" }}>
          A loose <span className="grad">thread.</span>
        </h1>
        <p>The page you were looking for isn’t on our loom. It may have moved, or the link may be mistyped.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 10 }}>
          <Link href="/shop" className="btn btn-maroon btn-sm">
            Shop the collection
            <i>
              <Icon name="right" size={17} />
            </i>
          </Link>
          <Link href="/" className="btn btn-plain">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
