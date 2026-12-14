"use client";

import Image from "next/image";
import Link from "next/link";
import { hrefForId } from "@/lib/catalog";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { sizes } from "@/lib/data";
import type { RackItem } from "@/lib/data";
import { rupees } from "@/lib/money";
import { Icon } from "./Icons";
import styles from "./RackDetail.module.css";
import { useStore } from "./Store";
import { WishButton } from "./WishButton";

type Props = { item: RackItem; fromX: number; onClose: () => void; onStep: (by: number) => void };

export function RackDetail({ item, fromX, onClose, onStep }: Props) {
  const { addToBag } = useStore();
  const [back, setBack] = useState(false);
  const [size, setSize] = useState<number | null>(null);
  const [availability, setAvailability] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLImageElement>(null);

  useEffect(() => root.current?.focus({ preventScroll: true }), []);

  return (
    <div
      ref={root}
      className={styles.detail}
      role="dialog"
      aria-label={item.name}
      tabIndex={-1}
      style={{ "--from-x": `${fromX}px` } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") onStep(-1);
        if (e.key === "ArrowRight") onStep(1);
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className={styles.close} onClick={onClose}>
        Close <Icon name="close" size={18} strokeWidth={1.4} />
      </button>
      <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Previous hanger" onClick={() => onStep(-1)}>
        <Icon name="left" size={20} strokeWidth={1.5} />
      </button>
      <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next hanger" onClick={() => onStep(1)}>
        <Icon name="right" size={20} strokeWidth={1.5} />
      </button>

      <div className={styles.lift}>
        <div className={styles.flip} data-back={back}>
          <Image ref={front} src={item.img} alt={`${item.name}, front`} width={960} height={960} sizes="520px" />
          <Image src={item.back} alt={`${item.name}, back`} width={960} height={960} sizes="520px" loading="eager" className={styles.reverse} />
        </div>
      </div>

      <div className={styles.info}>
        <h3>{item.name}</h3>
        <p>{rupees(item.price)}</p>
        <div className={styles.toggle} role="group" aria-label="Side">
          <button type="button" aria-pressed={!back} onClick={() => setBack(false)}>
            Front
          </button>
          <button type="button" aria-pressed={back} onClick={() => setBack(true)}>
            Back
          </button>
        </div>
        <div className={styles.sizes} role="group" aria-label={item.blouse ? "Blouse size" : "Size for the stitched blouse piece"}>
          {sizes.map((s) => (
            <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className={styles.buy}>
          <button
            type="button"
            disabled={size === null}
            onClick={() => addToBag({ ...item, id: `${item.id}-${size}`, name: `${item.name}, size ${size}` }, front.current)}
          >
            {size === null ? "Select a size" : "Add to bag"}
          </button>
          <WishButton item={item} className={styles.wish} size={18} />
        </div>
        <button type="button" className={styles.link} aria-expanded={availability} onClick={() => setAvailability((a) => !a)}>
          See availability
        </button>
        {availability && <p className={styles.note}>This is a demo collection, so live stock isn’t connected yet.</p>}
        <Link href={hrefForId(item.id)} className={styles.link}>
          View full details
        </Link>
      </div>
    </div>
  );
}
