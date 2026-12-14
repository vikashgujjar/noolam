"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FREE_SHIPPING_FROM } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import styles from "./OrderSummary.module.css";
import type { BagLine, Totals } from "./Store";

/** The ivory summary card used by the cart, checkout and order pages. */
export function OrderSummary({ totals, lines, coupon, children, title = "Order summary" }: { totals: Totals; lines?: BagLine[]; coupon?: string; children?: ReactNode; title?: string }) {
  const toFree = FREE_SHIPPING_FROM - (totals.subtotal - totals.discount);
  return (
    <aside className={`card ${styles.summary}`} aria-label={title}>
      <h2>{title}</h2>
      {lines && (
        <ul className={styles.lines}>
          {lines.map((l) => (
            <li key={l.id}>
              <span className={styles.thumb}>
                <Image src={l.img} alt="" width={120} height={150} sizes="56px" />
                <b>{l.qty}</b>
              </span>
              <span>{l.name}</span>
              <span>{rupees(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl>
        <div>
          <dt>
            Subtotal · {totals.count} {totals.count === 1 ? "piece" : "pieces"}
          </dt>
          <dd>{rupees(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className={styles.saving}>
            <dt>Coupon {coupon}</dt>
            <dd>−{rupees(totals.discount)}</dd>
          </div>
        )}
        <div>
          <dt>Shipping</dt>
          <dd>{totals.shipping ? rupees(totals.shipping) : "Free"}</dd>
        </div>
        <div className={styles.total}>
          <dt>
            Total
            <small>Inclusive of GST</small>
          </dt>
          <dd>{rupees(totals.total)}</dd>
        </div>
      </dl>
      {toFree > 0 && totals.count > 0 && <p className={styles.hint}>Add {rupees(toFree)} more for free standard shipping.</p>}
      {children}
    </aside>
  );
}
