"use client";

import Image from "next/image";
import Link from "next/link";
import { hrefForId } from "@/lib/catalog";
import { useRef } from "react";
import { bridals } from "@/lib/data";
import { rupees } from "@/lib/money";
import { through, useCarousel } from "@/lib/useCarousel";
import styles from "./Bridal.module.css";
import { Icon } from "./Icons";
import { useStore } from "./Store";
import { WishButton } from "./WishButton";

/** Centre arch stands upright; the others lean outwards, shrink and fade along a curve. */
function place(el: HTMLElement, d: number) {
  const side = Math.sign(d);
  const w = el.offsetWidth;
  const x = side * w * through([0, 0.79, 1.53, 2.23, 2.6], d);
  const y = w * through([0, -0.02, -0.12, -0.18, -0.2], d);
  el.style.transform = `translateX(-50%) translate(${x}px, ${y}px) rotate(${side * through([0, 8.7, 17.2, 26.4, 30], d)}deg) scale(${through([1, 0.84, 0.68, 0.52, 0.4], d)})`;
  el.style.opacity = String(through([1, 0.9, 0.7, 0.5, 0], d));
  el.style.zIndex = String(10 - Math.round(Math.abs(d)));
  el.style.setProperty("--centre", String(Math.max(0, 1 - Math.abs(d))));
}

export function Bridal() {
  const { addToBag } = useStore();
  const { index, stageProps, slideRef, next, prev, goTo } = useCarousel({ count: bridals.length, pxPerSlide: 280, place });
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const saree = bridals[index];

  return (
    <section id="bridal" className={styles.section}>
      <header className={styles.head}>
        <p className="eyebrow" data-reveal>For the muhurtham and every vow after</p>
        <h2 className="title" data-reveal="title">
          The Bridal <span className="grad grad-deep">Collection</span>
        </h2>
      </header>

      <div className={styles.stage} {...stageProps}>
        {bridals.map((b, i) => (
          <button
            key={b.id}
            type="button"
            ref={slideRef(i)}
            className={styles.card}
            aria-label={`Show ${b.name}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          >
            <span className={styles.arch}>
              <Image
                ref={(el) => {
                  images.current[i] = el;
                }}
                src={b.img}
                alt={`Bride in the ${b.name} saree`}
                width={750}
                height={1000}
                sizes="400px"
                draggable={false}
              />
            </span>
            {b.off && <span className={styles.tag}>−{b.off}%</span>}
          </button>
        ))}
      </div>

      <div className={styles.info} key={saree.id} aria-live="polite">
        <h3>
          <Link href={hrefForId(saree.id)}>{saree.name}</Link>
        </h3>
        <p>{saree.note}</p>
        <p className={styles.price}>
          {rupees(saree.price)}
          {saree.off && <small>{saree.off}% off included</small>}
        </p>
      </div>
      <div className={styles.controls}>
        <button type="button" className="round" aria-label="Previous saree" onClick={prev}>
          <Icon name="left" />
        </button>
        <button type="button" className={`btn btn-maroon ${styles.cart}`} onClick={() => addToBag(saree, images.current[index])}>
          Add to cart
        </button>
        <WishButton item={saree} className={styles.wish} />
        <button type="button" className="round" aria-label="Next saree" onClick={next}>
          <Icon name="right" />
        </button>
      </div>
    </section>
  );
}
