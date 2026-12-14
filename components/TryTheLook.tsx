"use client";

import Image from "next/image";
import Link from "next/link";
import { hrefForId } from "@/lib/catalog";
import { useRef } from "react";
import type { CSSProperties } from "react";
import { looks } from "@/lib/data";
import { rupees } from "@/lib/money";
import { through, useCarousel } from "@/lib/useCarousel";
import { Icon } from "./Icons";
import { useStore } from "./Store";
import styles from "./TryTheLook.module.css";
import { WishButton } from "./WishButton";

const START = looks.findIndex((l) => l.id === "ivory");

// While the section is pinned, this much page scroll brings up the next look.
const PIN = { steps: looks.length - 1, pxPerStep: 190 };

/** Centre model is sharp and largest; the rest shrink, blur and fade outwards. */
function place(el: HTMLElement, d: number, width: number) {
  const spread = Math.max(width, 620);
  const x = Math.sign(d) * spread * through([0, 0.235, 0.405, 0.5, 0.56], d);
  const blur = through([0, 0.7, 3.5, 7, 9], d);
  el.style.transform = `translateX(-50%) translateX(${x}px) scale(${through([1, 0.9, 0.77, 0.66, 0.6], d)})`;
  el.style.filter = blur > 0.05 ? `blur(${blur}px)` : "none";
  el.style.opacity = String(through([1, 0.96, 0.7, 0.4, 0], d));
  el.style.zIndex = String(10 - Math.round(Math.abs(d)));
}

export function TryTheLook() {
  const { addToBag } = useStore();
  const { index, pinRef, stageProps, slideRef, next, prev, goTo } = useCarousel({
    count: looks.length,
    start: START,
    pxPerSlide: 260,
    place,
    pin: PIN,
  });
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const look = looks[index];
  const total = look.pieces.reduce((sum, p) => sum + p.price, 0);
  const bundle = { id: `bundle-${look.id}`, name: `${look.name}, full look`, price: Math.round(total * 0.9), img: look.img };

  return (
    <div id="look" ref={pinRef} className={styles.pin} style={{ "--travel": `${PIN.steps * PIN.pxPerStep}px` } as CSSProperties}>
      <section className={styles.section} aria-label="Try the Look">
        <div className={styles.stageWrap}>
          <header className={styles.head}>
            <p className="eyebrow" data-reveal>Styled head to toe</p>
            <h2 className="title" data-reveal="title">
              Try the <span className="grad grad-deep">Look.</span>
            </h2>
            <p data-reveal>Eight looks, styled head to toe. Tap a look to see the pieces.</p>
          </header>

          <div className={styles.stage} {...stageProps}>
            {looks.map((l, i) => (
              <button
                key={l.id}
                type="button"
                ref={slideRef(i)}
                className={styles.model}
                aria-label={`Show look ${i + 1}: ${l.name}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
              >
                <Image
                  ref={(el) => {
                    images.current[i] = el;
                  }}
                  src={l.img}
                  alt=""
                  width={600}
                  height={1100}
                  sizes="420px"
                  draggable={false}
                />
              </button>
            ))}
          </div>

          <div className={styles.controls}>
            <button type="button" onClick={prev} aria-label="Previous look">
              <Icon name="left" size={26} strokeWidth={1.3} />
            </button>
            <div className={styles.counter}>
              <span className={styles.bar} aria-hidden="true">
                <i style={{ width: `${100 / looks.length}%`, transform: `translateX(${index * 100}%)` }} />
              </span>
              <p>
                {index + 1} of {looks.length} · {look.name}
              </p>
            </div>
            <p className={styles.hint}>Scroll or drag</p>
            <button type="button" onClick={next} aria-label="Next look">
              <Icon name="right" size={26} strokeWidth={1.3} />
            </button>
          </div>
        </div>

        <aside className={styles.panel} aria-label="In this look">
          <h3>In this look</h3>
          <ol key={look.id}>
            {look.pieces.map((p, i) => (
              <li key={p.id}>
                <span className={styles.thumb}>
                  <Image src={p.img} alt="" width={160} height={160} sizes="80px" />
                  <small>{i + 1}</small>
                </span>
                <div>
                  <small>NOOLAM · {p.kind}</small>
                  <p>
                    <Link href={hrefForId(p.id)}>{p.name}</Link>
                  </p>
                  <span>{rupees(p.price)}</span>
                </div>
                <WishButton item={p} size={17} />
                <button
                  type="button"
                  className={styles.add}
                  aria-label={`Add ${p.name} to bag`}
                  onClick={(e) => addToBag(p, e.currentTarget.closest("li")?.querySelector("img"))}
                >
                  <Icon name="plus" size={20} strokeWidth={1.4} />
                </button>
              </li>
            ))}
          </ol>
          <div className={styles.bundle}>
            <p>
              Complete the look
              <small>Bundle all {look.pieces.length} pieces · save 10%</small>
            </p>
            <p>
              <s>{rupees(total)}</s> <b>{rupees(bundle.price)}</b>
            </p>
          </div>
          <div className={styles.buy}>
            <button type="button" className="btn btn-maroon" onClick={() => addToBag(bundle, images.current[index])}>
              Add full look to bag
              <i>
                <Icon name="cart" size={20} />
              </i>
            </button>
            <WishButton item={bundle} className={styles.bigWish} size={21} />
          </div>
        </aside>
      </section>
    </div>
  );
}
