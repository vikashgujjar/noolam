import Link from "next/link";
import type { ReactNode } from "react";
import { PageHead } from "./PageHead";
import styles from "./HelpPage.module.css";

export const HELP_LINKS = [
  ["/faq", "FAQ"],
  ["/shipping-returns", "Shipping & returns"],
  ["/size-guide", "Size guide"],
  ["/care-guide", "Silk care guide"],
  ["/track-order", "Track an order"],
  ["/contact", "Contact us"],
  ["/terms", "Terms & conditions"],
  ["/privacy-policy", "Privacy policy"],
] as const;

/** Help and policy pages: heading, a side menu of the other help pages, and the text. */
export function HelpPage({ path, eyebrow, title, intro, updated, sample = false, children }: { path: string; eyebrow: string; title: ReactNode; intro?: ReactNode; updated?: string; sample?: boolean; children: ReactNode }) {
  const label = HELP_LINKS.find(([h]) => h === path)?.[1] ?? "";
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Help", href: "/faq" }, { label }]} eyebrow={eyebrow} title={title} intro={intro} />
      <div className={styles.wrap}>
        <nav className={styles.side} aria-label="Help pages">
          <p className="eyebrow">Help</p>
          <ul>
            {HELP_LINKS.map(([href, text]) => (
              <li key={href}>
                <Link href={href} aria-current={href === path ? "page" : undefined}>
                  {text}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.ask}>
            <p>Can’t find what you need?</p>
            <Link href="/contact" className="link">
              Write to us
            </Link>
          </div>
        </nav>
        <article className={styles.body}>
          {(sample || updated) && (
            <div className={styles.meta}>
              {updated && <p className="muted">Last updated {updated}</p>}
              {sample && <p className="notice">This is sample text for a demo store. Have it written or checked by a lawyer before the site takes real orders.</p>}
            </div>
          )}
          {children}
        </article>
      </div>
    </div>
  );
}
