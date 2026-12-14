"use client";

import Image from "next/image";
import Link from "next/link";
import { hrefForId } from "@/lib/catalog";
import type { CSSProperties, PointerEvent } from "react";
import { silks } from "@/lib/data";
import { rupees } from "@/lib/money";
import { useCarousel } from "@/lib/useCarousel";
import { Icon } from "./Icons";
import styles from "./PickASilk.module.css";
import { useStore } from "./Store";
import { WishButton } from "./WishButton";

const START = silks.findIndex((s) => s.id === "silk-bengal");
const FAN = 3.3; // degrees between neighbouring cards

/** Cards sit edge to edge on a gentle circle, fanning out from the centre. */
function place(el: HTMLElement, d: number) {
  const radius = (el.offsetWidth * 1.065) / Math.sin((FAN * Math.PI) / 180);
  const rad = (d * FAN * Math.PI) / 180;
  el.style.transform = `translateX(-50%) translate(${Math.sin(rad) * radius}px, ${(1 - Math.cos(rad)) * radius * 1.45}px) rotate(${d * FAN}deg)`;
  el.style.zIndex = String(10 - Math.round(Math.abs(d)));
  // Cards wrap round from one end to the other here, so hide the jump.
  el.style.visibility = Math.abs(d) > 3.7 ? "hidden" : "visible";
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  const s = e.currentTarget.style;
  s.setProperty("--rx", `${(0.5 - y) * 16}deg`);
  s.setProperty("--ry", `${(x - 0.5) * 20}deg`);
  s.setProperty("--gx", `${x * 100}%`);
  s.setProperty("--gy", `${y * 100}%`);
}

function level(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--rx");
  e.currentTarget.style.removeProperty("--ry");
}

export function PickASilk() {
  const { addToBag } = useStore();
  const { index, stageProps, slideRef, goTo } = useCarousel({ count: silks.length, start: START, pxPerSlide: 330, place });

  return (
    <section id="silk" className={styles.section}>
      <header className={styles.head}>
        <h2 className="title" data-reveal="title">
          Pick a <span className="grad grad-deep">Silk</span>
        </h2>
        <p data-reveal>
          Tilt a card, press it, poke the silk. Hit{" "}
          <span className={styles.dot}>
            <Icon name="plus" size={15} strokeWidth={2.6} />
          </span>{" "}
          to drop a saree into your bag, or open a card for the full story.
        </p>
      </header>

      <div className={styles.stage} {...stageProps}>
        {silks.map((s, i) => (
          <article
            key={s.id}
            ref={slideRef(i)}
            className={styles.slot}
            aria-label={s.name}
            onFocus={(e) => {
              if (i !== index && e.target.matches(":focus-visible")) goTo(i);
            }}
          >
            <div className={styles.card} style={{ "--bg": s.bg, "--ink": s.ink } as CSSProperties} onPointerMove={tilt} onPointerLeave={level}>
              <h3>
                <span>{s.title[0]}</span>
                <span>{s.title[1]}</span>
              </h3>
              <Image
                src={s.img}
                alt={`Model in the ${s.name} saree`}
                width={600}
                height={1100}
                sizes="300px"
                draggable={false}
                className={styles.model}
              />
              <p className={styles.price}>{rupees(s.price)}</p>
              {/* The whole card opens the saree's page; a drag across it doesn't (see useCarousel). */}
              <Link href={hrefForId(s.id)} className={styles.open} draggable={false} aria-label={`View ${s.name}, ${rupees(s.price)}`} />
              <WishButton item={s} className={styles.wish} />
              <button
                type="button"
                className={styles.add}
                aria-label={`Add ${s.name} to bag`}
                onClick={(e) => addToBag(s, e.currentTarget.parentElement?.querySelector("img"))}
              >
                <Icon name="plus" size={22} strokeWidth={2.4} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
