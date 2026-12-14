"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { categoryBySlug, discount, productHref } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import { Icon } from "./Icons";
import styles from "./ProductCard.module.css";
import { useStore } from "./Store";
import { WishButton } from "./WishButton";

/** A product in a grid: arch-framed picture, wishlist heart and a quick add (or "choose a size"). */
export function ProductCard({ product: p, preload = false }: { product: Product; preload?: boolean }) {
  const { addToBag } = useStore();
  const img = useRef<HTMLImageElement>(null);
  const off = discount(p);
  return (
    <article className={styles.card}>
      <Link href={productHref(p)} className={styles.frame} data-cutout={p.cutout}>
        <Image ref={img} src={p.img} alt={p.name} width={600} height={800} sizes="(max-width: 600px) 46vw, 320px" preload={preload} />
        {p.images[1] && <Image src={p.images[1]} alt="" width={600} height={800} sizes="(max-width: 600px) 46vw, 320px" className={styles.alt} />}
        {p.badge && <span className={`badge ${off ? "" : "badge-gold"} ${styles.badge}`}>{p.badge}</span>}
      </Link>
      <WishButton item={p} className={styles.wish} />
      {p.sizeRequired ? (
        <Link href={productHref(p)} className={styles.add} aria-label={`Choose a size for ${p.name}`}>
          <Icon name="right" size={18} strokeWidth={2.2} />
        </Link>
      ) : (
        <button
          type="button"
          className={styles.add}
          aria-label={`Add ${p.name} to bag`}
          onClick={() => {
            addToBag(p, img.current);
          }}
        >
          <Icon name="plus" size={20} strokeWidth={2.4} />
        </button>
      )}
      <div className={styles.text}>
        <small>{categoryBySlug(p.category)?.name}</small>
        <h3>
          <Link href={productHref(p)}>{p.name}</Link>
        </h3>
        <p className="price">
          {rupees(p.price)}
          {p.mrp && <s>{rupees(p.mrp)}</s>}
        </p>
      </div>
    </article>
  );
}
