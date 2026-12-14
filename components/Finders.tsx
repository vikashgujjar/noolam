"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useState } from "react";
import { categories, hrefForId, productForId, products, search } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import { Icon } from "./Icons";
import { OrderTimeline } from "./OrderView";
import { ProductCard } from "./ProductCard";
import { useStore, type Order } from "./Store";
import styles from "./Finders.module.css";

/* ---------- Wishlist ---------- */
export function WishlistView() {
  const { ready, wishlist, toggleWish, addToBag, notify, openPanel } = useStore();
  if (!ready) return <div className="skeleton" style={{ minHeight: 420 }} />;
  if (!wishlist.length)
    return (
      <div className="empty card">
        <h2>Your wishlist is empty</h2>
        <p>Tap the heart on any silk to keep it here while you decide. It stays saved in this browser.</p>
        <Link href="/shop" className="btn btn-maroon btn-sm">
          Find something you love
          <i>
            <Icon name="right" size={17} />
          </i>
        </Link>
      </div>
    );

  const found = wishlist.map((w) => ({ w, p: productForId(w.id) }));
  return (
    <>
      <div className={styles.bar}>
        <p className="muted">
          {wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"} saved
        </p>
        <button
          type="button"
          className="btn btn-plain"
          onClick={() => {
            const ready = wishlist.filter((w) => !productForId(w.id)?.sizeRequired || /-\d+$/.test(w.id));
            ready.forEach((w) => addToBag(w));
            if (ready.length > 1) notify(`${ready.length} pieces added to your bag`, { label: "View bag", run: () => openPanel("bag") });
            else if (!ready.length) notify("Choose sizes on each piece first.");
          }}
        >
          Move all to bag
        </button>
      </div>
      <ul className="products">
        {found.map(({ w, p }) =>
          p && p.id === w.id ? (
            <li key={w.id}>
              <ProductCard product={p} />
            </li>
          ) : (
            <li key={w.id} className={styles.saved}>
              <Link href={hrefForId(w.id)} className={styles.savedImg}>
                <Image src={w.img} alt={w.name} width={300} height={400} />
              </Link>
              <h3>
                <Link href={hrefForId(w.id)}>{w.name}</Link>
              </h3>
              <p className="price">{rupees(w.price)}</p>
              <div className={styles.savedActions}>
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    addToBag(w);
                  }}
                >
                  Add to bag
                </button>
                <button type="button" className="link" onClick={() => toggleWish(w)}>
                  Remove
                </button>
              </div>
            </li>
          ),
        )}
      </ul>
    </>
  );
}

/* ---------- Search ---------- */
const POPULAR = ["bridal", "green", "zari", "half saree", "checked", "blouse", "choker"];

export function SearchView() {
  const params = useSearchParams();
  const [text, setText] = useState(params.get("q") ?? "");
  // Results follow the typing; the address keeps up quietly so Back returns to the same search.
  const q = useDeferredValue(text.trim());
  const results = q.length > 1 ? search(q) : [];
  useEffect(() => {
    const url = q ? `/search?q=${encodeURIComponent(q)}` : "/search";
    if (url !== location.pathname + location.search) history.replaceState(history.state, "", url);
  }, [q]);

  return (
    <>
      <form
        role="search"
        action="/search"
        className={styles.search}
        onSubmit={(e) => {
          e.preventDefault();
          // On phones, close the keyboard so the results can be seen.
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <Icon name="search" size={22} />
        <input name="q" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search silks, colours, jewellery…" aria-label="Search the store" autoFocus={!q} />
        <button type="submit" className="btn btn-maroon btn-sm">
          Search
        </button>
      </form>

      <div className={styles.chips}>
        <span className="muted">Popular:</span>
        {POPULAR.map((p) => (
          <button key={p} type="button" onClick={() => setText(p)} aria-pressed={p === q.toLowerCase()}>
            {p}
          </button>
        ))}
      </div>

      {q.length > 1 ? (
        <>
          <p className={styles.count} role="status">
            {results.length ? (
              <>
                {results.length} {results.length === 1 ? "result" : "results"} for <b>“{q}”</b>
              </>
            ) : (
              <>
                Nothing matched <b>“{q}”</b>. Try a colour, a weave or one of the collections below.
              </>
            )}
          </p>
          <ul className="products">
            {(results.length ? results : products.filter((p) => p.badge).slice(0, 8)).map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className={styles.cats}>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`}>
                <Image src={c.img} alt="" width={240} height={300} />
                <span>{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* ---------- Track an order ---------- */
export function TrackOrder() {
  const { ready, orders, user } = useStore();
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [found, setFound] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const look = (e: React.FormEvent) => {
    e.preventDefault();
    const o = orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase() && o.email.toLowerCase() === email.trim().toLowerCase());
    setFound(o ?? null);
    setError(o ? "" : "We couldn’t find an order with that number and email. Orders in this demo are kept in the browser they were placed from.");
  };

  return (
    <div className={styles.track}>
      <form className="card form" onSubmit={look} noValidate>
        <h2>Find your order</h2>
        <label className="field">
          Order number
          <small>It starts with NL and is in your confirmation.</small>
          <input className="input" value={id} onChange={(e) => setId(e.target.value)} placeholder="NL1234567" autoComplete="off" required />
        </label>
        <label className="field">
          Email used at checkout
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        {error && (
          <p className="field" role="alert">
            <span className="error">{error}</span>
          </p>
        )}
        <button type="submit" className="btn btn-maroon btn-block" disabled={!ready}>
          Track order
          <i>
            <Icon name="truck" size={18} />
          </i>
        </button>
        {user && orders.length > 0 && (
          <p className="muted" style={{ fontSize: 15 }}>
            Signed in? Your orders are also in{" "}
            <Link href="/account/orders" className="link">
              My account
            </Link>
            .
          </p>
        )}
      </form>
      <div>
        {found ? (
          <div className={styles.result}>
            <p className="eyebrow">Order {found.id}</p>
            <OrderTimeline order={found} />
            <Link href={`/order/${found.id}`} className="btn btn-maroon btn-sm">
              See full order
              <i>
                <Icon name="right" size={17} />
              </i>
            </Link>
          </div>
        ) : (
          <div className={styles.how}>
            <h2 className="card-title">How delivery works</h2>
            <ol>
              <li>
                <b>Packed at the loom house.</b> Each silk is checked for weave and zari, folded in muslin and boxed within a day.
              </li>
              <li>
                <b>Shipped, insured.</b> Every parcel is fully insured and needs a signature on delivery.
              </li>
              <li>
                <b>Out for delivery.</b> You’d get a message on the morning it’s due.
              </li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

/** On the public wishlist page, give signed-in shoppers a way back to their account. */
export function WishlistAccountLink() {
  const { ready, user } = useStore();
  if (!ready || !user) return null;
  return (
    <p style={{ margin: "-8px 0 22px" }}>
      <Link href="/account" className="link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <Icon name="left" size={16} /> Back to my account
      </Link>
    </p>
  );
}
