"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COUPONS, hrefForId, productForId, products } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import styles from "./CartView.module.css";
import { Icon } from "./Icons";
import { OrderSummary } from "./OrderSummary";
import { ProductCard } from "./ProductCard";
import { totalsFor, useStore } from "./Store";

export const COUPON_KEY = "noolam-coupon";

/** Applying a code here carries it through to checkout. */
export function CouponField({ coupon, setCoupon }: { coupon: string; setCoupon: (c: string) => void }) {
  const [code, setCode] = useState(coupon);
  const [error, setError] = useState("");
  return (
    <form
      className={styles.coupon}
      onSubmit={(e) => {
        e.preventDefault();
        const c = code.trim().toUpperCase();
        if (!COUPONS[c]) {
          setError("That code isn’t valid. Try WELCOME10.");
          return;
        }
        setError("");
        setCoupon(c);
        sessionStorage.setItem(COUPON_KEY, c);
      }}
    >
      <label htmlFor="coupon">Coupon code</label>
      {coupon ? (
        <p className={styles.applied}>
          <Icon name="check" size={18} /> <b>{coupon}</b> {COUPONS[coupon].label}
          <button
            type="button"
            className="link"
            onClick={() => {
              setCoupon("");
              setCode("");
              sessionStorage.removeItem(COUPON_KEY);
            }}
          >
            Remove
          </button>
        </p>
      ) : (
        <div>
          <input id="coupon" className="input" placeholder="WELCOME10" value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={!!error} aria-describedby="coupon-error" />
          <button type="submit" className="btn btn-plain">
            Apply
          </button>
        </div>
      )}
      {error && (
        <p id="coupon-error" className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export function CartView() {
  const { ready, bag, setQty, toggleWish, isWished, notify } = useStore();
  const [coupon, setCoupon] = useState(() => (typeof window === "undefined" ? "" : (sessionStorage.getItem(COUPON_KEY) ?? "")));
  const totals = totalsFor(bag, "standard", coupon);
  const inBag = new Set(bag.map((l) => productForId(l.id)?.id));
  const suggestions = products.filter((p) => !inBag.has(p.id) && p.category === "jewellery").slice(0, 4);

  if (!ready) return <div className="skeleton" />;

  if (!bag.length)
    return (
      <div className="empty card">
        <h2>Your bag is empty</h2>
        <p>Six yards of Kanchipuram silk would sit nicely in here. Start with the collection, or a styled look.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/shop" className="btn btn-maroon btn-sm">
            Shop the collection
            <i>
              <Icon name="right" size={17} />
            </i>
          </Link>
          <Link href="/#look" className="btn btn-plain">
            Try a look
          </Link>
        </div>
      </div>
    );

  return (
    <>
      <div className={styles.layout}>
        <section aria-label="Pieces in your bag">
          <ul className={styles.lines}>
            {bag.map((l) => (
              <li key={l.id}>
                <Link href={hrefForId(l.id)} className={styles.thumb}>
                  <Image src={l.img} alt="" width={240} height={300} sizes="120px" />
                </Link>
                <div className={styles.text}>
                  <h3>
                    <Link href={hrefForId(l.id)}>{l.name}</Link>
                  </h3>
                  <p className="price">{rupees(l.price)}</p>
                  <div className={styles.row}>
                    <span className={styles.qty} role="group" aria-label={`Quantity of ${l.name}`}>
                      <button type="button" aria-label="One fewer" onClick={() => setQty(l.id, l.qty - 1)}>
                        <Icon name="minus" size={15} />
                      </button>
                      <output>{l.qty}</output>
                      <button type="button" aria-label="One more" onClick={() => setQty(l.id, l.qty + 1)} disabled={l.qty >= 10}>
                        <Icon name="plus" size={15} />
                      </button>
                    </span>
                    {!isWished(l.id) && (
                      <button
                        type="button"
                        className="link"
                        onClick={() => {
                          toggleWish(l);
                          setQty(l.id, 0);
                          notify(`${l.name} moved to your wishlist`);
                        }}
                      >
                        Save for later
                      </button>
                    )}
                    <button type="button" className="link" onClick={() => setQty(l.id, 0)}>
                      Remove
                    </button>
                  </div>
                </div>
                <b className={styles.lineTotal}>{rupees(l.price * l.qty)}</b>
              </li>
            ))}
          </ul>
          <Link href="/shop" className="link">
            ← Continue shopping
          </Link>
        </section>

        <OrderSummary totals={totals} coupon={coupon}>
          <CouponField coupon={coupon} setCoupon={setCoupon} />
          <Link href="/checkout" className="btn btn-maroon btn-block">
            Proceed to checkout
            <i>
              <Icon name="right" size={17} />
            </i>
          </Link>
          <p className={styles.secure}>Demo store: checkout takes no payment.</p>
        </OrderSummary>
        {/* On phones the summary sits below every line, so the total and the way on stay pinned to the bottom. */}
        <div className={styles.mobileBar}>
          <p>
            <small>
              Total · {totals.count} {totals.count === 1 ? "piece" : "pieces"}
            </small>
            <b>{rupees(totals.total)}</b>
          </p>
          <Link href="/checkout" className="btn btn-maroon btn-sm">
            Checkout
            <i>
              <Icon name="right" size={16} />
            </i>
          </Link>
        </div>
      </div>

      {suggestions.length > 0 && (
        <section className={styles.more}>
          <header className="page-head">
            <div>
              <p className="eyebrow">Finish the drape</p>
              <h2 className="title" style={{ fontSize: "clamp(30px, 2.8vw, 46px)" }}>
                Temple <span className="grad">jewellery</span>
              </h2>
            </div>
            <Link href="/shop/jewellery" className="link">
              View all jewellery
            </Link>
          </header>
          <ul className="products">
            {suggestions.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
