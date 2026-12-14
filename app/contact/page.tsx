import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icons";
import { PageHead } from "@/components/PageHead";
import styles from "./contact.module.css";

export const metadata: Metadata = { title: "Contact & visit", description: "Write to NOOLAM or visit our silk house in Kanchipuram." };

export default function Page() {
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Contact" }]} eyebrow="We’re here" title={<>Write, or come <span className="grad">and drape.</span></>} intro="Questions about a silk, an order or a bridal trousseau: we reply within one working day." />
      <div className={styles.grid}>
        <ContactForm />
        <aside className={styles.store}>
          <div className={styles.photo}>
            <Image src="/images/hero.webp" alt="Inside the NOOLAM silk house" fill sizes="(max-width: 900px) 92vw, 480px" />
          </div>
          <div className={`on-dark ${styles.info}`}>
            <p className="eyebrow">Visit the store</p>
            <h2>The NOOLAM silk house</h2>
            <ul>
              <li>
                <Icon name="pin" size={20} />
                <span>Kanchipuram, Tamil Nadu</span>
              </li>
              <li>
                <Icon name="box" size={20} />
                <span>Monday to Saturday, 10am to 8pm</span>
              </li>
              <li>
                <Icon name="mail" size={20} />
                <a href="mailto:hello@noolam.example">hello@noolam.example</a>
              </li>
            </ul>
            <p>Bridal appointments get a private room, coffee, and the whole collection brought to you. Mention it in your message and we’ll find a time.</p>
            <p className="muted" style={{ fontSize: 13.5 }}>
              Demo details: the address and email are placeholders.
            </p>
          </div>
        </aside>
      </div>
      <section className={styles.quick}>
        {[
          ["/track-order", "truck", "Track an order", "Follow your silk from our loom house to your door."],
          ["/shipping-returns", "box", "Returns", "7 days, free pickup, refunds in 5–7 working days."],
          ["/faq", "search", "FAQ", "Zari, colours, sizing, payments and more."],
        ].map(([href, icon, title, text]) => (
          <Link key={href} href={href}>
            <i>
              <Icon name={icon as "box"} size={22} />
            </i>
            <b>{title}</b>
            <span>{text}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
