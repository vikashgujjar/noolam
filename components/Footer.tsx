import type { CSSProperties } from "react";
import styles from "./Footer.module.css";
import { Logo } from "./Logo";

const weave = [
  ["Silk", "Mulberry yarn is twisted, dyed and stretched by hand before it meets the loom."],
  ["Korvai", "Body and border are woven in two colours and interlocked, pick by pick."],
  ["Zari", "Silver-core thread, gilded gold, draws the temple spires along the border."],
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <section id="weave" className={styles.weave}>
        <h2 className="title" data-reveal="title">The Weave</h2>
        <dl>
          {weave.map(([name, text], i) => (
            <div key={name} data-reveal style={{ "--i": i } as CSSProperties}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="store" className={styles.store}>
        <Logo />
        <p>Kanchipuram, Tamil Nadu</p>
        <p>NOOLAM is a demo brand. Products, prices and imagery are for showcase only.</p>
      </section>
    </footer>
  );
}
