import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./AuthLayout.module.css";

/** Bridal photograph on one side, the form card on the other. */
export function AuthLayout({ eyebrow, title, intro, children, footer, img = "/images/bridal3.webp" }: { eyebrow: string; title: ReactNode; intro: string; children: ReactNode; footer?: ReactNode; img?: string }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.photo}>
        <Image src={img} alt="" fill sizes="(max-width: 900px) 0px, 45vw" preload />
        <blockquote>
          <p>“Six yards, woven slowly, worn for a lifetime.”</p>
          <cite>The NOOLAM looms, Kanchipuram</cite>
        </blockquote>
      </div>
      <div className={styles.panel}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="title">{title}</h1>
        <p className={styles.intro}>{intro}</p>
        {children}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
