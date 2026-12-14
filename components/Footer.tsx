import Link from "next/link";
import type { CSSProperties } from "react";
import { categories } from "@/lib/catalog";
import styles from "./Footer.module.css";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const weave = [
  ["Silk", "Mulberry yarn is twisted, dyed and stretched by hand before it meets the loom."],
  ["Korvai", "Body and border are woven in two colours and interlocked, pick by pick."],
  ["Zari", "Silver-core thread, gilded gold, draws the temple spires along the border."],
];

const columns: [string, [string, string][]][] = [
  ["Shop", [["All silks", "/shop"], ...categories.map((c): [string, string] => [c.name, `/shop/${c.slug}`])]],
  [
    "Help",
    [
      ["Track your order", "/track-order"],
      ["Shipping & returns", "/shipping-returns"],
      ["Size guide", "/size-guide"],
      ["Silk care guide", "/care-guide"],
      ["FAQ", "/faq"],
      ["Contact us", "/contact"],
    ],
  ],
  [
    "Account",
    [
      ["Sign in", "/login"],
      ["Create an account", "/register"],
      ["My orders", "/account/orders"],
      ["Wishlist", "/wishlist"],
      ["Bag", "/cart"],
    ],
  ],
  [
    "NOOLAM",
    [
      ["Our story", "/about"],
      ["Visit the store", "/contact"],
      ["Terms & conditions", "/terms"],
      ["Privacy policy", "/privacy-policy"],
    ],
  ],
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* <section id="weave" className={styles.weave}>
        <h2 className="title" data-reveal="title">
          The Weave
        </h2>
        <dl>
          {weave.map(([name, text], i) => (
            <div key={name} data-reveal style={{ "--i": i } as CSSProperties}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section> */}

      <div className={styles.main}>
        <div className={styles.brand}>
          <Logo />
          <p>Kanjivaram silk from the temple looms of Kanchipuram, bordered in real zari and finished by hand.</p>
          <Newsletter />
        </div>
        {columns.map(([title, items]) => (
          <nav key={title} aria-label={title} className={styles.col}>
            <h3>{title}</h3>
            <ul>
              {items.map(([label, href]) => (
                <li key={label}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div id="store" className={styles.store}>
        <p>© 2026 NOOLAM · Kanchipuram, Tamil Nadu</p>
        <p>NOOLAM is a demo brand. Products, prices and imagery are for showcase only, and no orders are fulfilled.</p>
      </div>
    </footer>
  );
}
