import Link from "next/link";
import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import { moods } from "@/lib/data";

/** SVG <image> can't use next/image, so ask the optimiser for one sharp-enough size (arches are at most ~300px wide). */
const archPhoto = (src: string) => getImageProps({ src, alt: "", width: 300, height: 510, quality: 75 }).props.src;
import styles from "./SixMoods.module.css";

const outer =
  "M101 28C96 45 80 56 62 68C45 78 30 92 30 116V134H19V152H10V338H192V152H183V134H172V116C172 92 157 78 140 68C122 56 106 45 101 28Z";
const inner =
  "M101 37C97 49 85 58 68 69C50 80 38 94 38 116V136H27V154H19V330H183V154H175V136H165V116C165 94 152 80 134 69C117 58 105 49 101 37Z";
const finial =
  "M101 6c2 3 2.6 4 2.6 5.2a2.6 2.6 0 0 1-5.2 0C98.4 10 99 9 101 6ZM97.5 13.4h7c1.5 1 1.5 3.6 0 4.8h-7c-1.5-1.2-1.5-3.8 0-4.8ZM96 19.2h10v1.8H96ZM94 22h14v2H94ZM100.4 24h1.2v6h-1.2Z";

export function SixMoods() {
  return (
    <section id="archive" className={styles.section}>
      <header className={styles.head}>
        <div>
          <p className="eyebrow" data-reveal>The NOOLAM Archive</p>
          <h2 className="title" data-reveal="title">
            Six Moods. <span className="grad">Timeless Drapes</span>
          </h2>
        </div>
        <p data-reveal>Woven by hand, worn for a lifetime. Six silk stories, from quiet mornings to festive evenings.</p>
      </header>
      <ul className={styles.arches} data-scroll>
        {moods.map((m, i) => (
          <li key={m.name} data-reveal style={{ "--i": i } as CSSProperties}>
            <Link href={m.href}>
              <svg viewBox="0 0 202 345" aria-hidden="true">
                <defs>
                  <clipPath id={`arch-${i}`}>
                    <path d={outer} />
                  </clipPath>
                </defs>
                <g clipPath={`url(#arch-${i})`}>
                  <image href={archPhoto(m.img)} x="8" y="24" width="187" height="317" preserveAspectRatio="xMidYMid slice" className={styles.photo} />
                </g>
                <path d={inner} className={styles.inner} />
                <path d={outer} className={styles.outer} />
                <path d={finial} className={styles.finial} />
              </svg>
              <span>{m.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
