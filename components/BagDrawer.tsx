"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { hrefForId } from "@/lib/catalog";
import { silks } from "@/lib/data";
import { rupees } from "@/lib/money";
import styles from "./BagDrawer.module.css";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import { useStore } from "./Store";

const suggestions = ["silk-bengal", "silk-rani", "silk-magenta"].flatMap((id) => silks.filter((s) => s.id === id));

/** Jewellery and bridal shots have a backdrop of their own; the rest are cut-outs. */
const photo = (img: string) => (img.includes("/piece-") ? "piece" : img.includes("/bridal") ? "full" : undefined);

const ARCH = "M60 10C57 22 46 29 35 36C24 43 16 51 16 66V78H9V90H3V148H117V90H111V78H104V66C104 51 96 43 85 36C74 29 63 22 60 10Z";
const ARCH_INNER = "M60 18C56 28 47 34 38 40C28 46 22 54 22 67V83H15V95H9V142H111V95H105V83H98V67C98 54 92 46 82 40C73 34 64 28 60 18Z";

/** A small gopuram window, as in Six Moods, with an icon standing inside it. */
function Arch({ icon }: { icon: "bag" | "heart" }) {
  return (
    <span className={styles.arch}>
      <svg viewBox="0 0 120 152" aria-hidden="true">
        <defs>
          <linearGradient id="drawer-arch" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8f1a2d" />
            <stop offset="1" stopColor="#2c0b16" />
          </linearGradient>
        </defs>
        <path d={ARCH} fill="url(#drawer-arch)" stroke="#c39443" strokeWidth="1.4" />
        <path d={ARCH_INNER} fill="none" stroke="#e8c26d" strokeWidth=".8" opacity=".7" />
        <circle cx="60" cy="5" r="2.6" fill="#bd8a33" />
      </svg>
      <Icon name={icon} size={40} strokeWidth={1.2} />
    </span>
  );
}

export function BagDrawer() {
  const { bag, wishlist, panel, openPanel, setQty, toggleWish, addToBag } = useStore();
  const dialog = useRef<HTMLDialogElement>(null);
  const total = bag.reduce((sum, l) => sum + l.price * l.qty, 0);
  const count = bag.reduce((n, l) => n + l.qty, 0);
  const close = () => openPanel(null);

  useEffect(() => {
    const d = dialog.current;
    if (panel && !d?.open) d?.showModal();
    if (!panel && d?.open) d.close();
  }, [panel]);

  const empty = (icon: "bag" | "heart", title: string, text: ReactNode) => (
    <div className={styles.empty}>
      <Arch icon={icon} />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link href="/shop" className="btn btn-maroon" onClick={close}>
        Shop the collection
        <i>
          <Icon name="upRight" size={17} />
        </i>
      </Link>
      <h3>Begin with a silk</h3>
      <ul className={styles.picks}>
        {suggestions.map((s) => (
          <li key={s.id}>
            <span style={{ background: s.bg }}>
              <Image src={s.img} alt="" width={240} height={440} sizes="120px" />
              <button type="button" aria-label={`Add ${s.name} to bag`} onClick={() => addToBag(s)}>
                <Icon name="plus" size={17} strokeWidth={2.4} />
              </button>
            </span>
            <p>{s.name}</p>
            <small>{rupees(s.price)}</small>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <dialog
      ref={dialog}
      className={styles.drawer}
      aria-label={panel === "wishlist" ? "Wishlist" : "Bag"}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className={styles.inner}>
        <header className={styles.head}>
          <Logo />
          <button type="button" className={styles.close} aria-label="Close" onClick={close}>
            <Icon name="close" size={18} />
          </button>
          <div className={styles.tabs}>
            <button type="button" aria-pressed={panel === "bag"} onClick={() => openPanel("bag")}>
              <Icon name="bag" size={18} />
              Bag <span>{count}</span>
            </button>
            <button type="button" aria-pressed={panel === "wishlist"} onClick={() => openPanel("wishlist")}>
              <Icon name="heart" size={18} />
              Wishlist <span>{wishlist.length}</span>
            </button>
          </div>
        </header>

        <div className={styles.body} key={panel}>
          {panel === "wishlist" &&
            (wishlist.length === 0 ? (
              empty("heart", "Nothing saved yet", "Tap a heart on any piece and it will wait for you here.")
            ) : (
              <ul className={styles.lines}>
                {wishlist.map((w) => (
                  <li key={w.id}>
                    <Image src={w.img} alt="" width={160} height={200} sizes="90px" data-photo={photo(w.img)} />
                    <div>
                      <p>
                        <Link href={hrefForId(w.id)} onClick={close}>
                          {w.name}
                        </Link>
                      </p>
                      <b>{rupees(w.price)}</b>
                      <div className={styles.row}>
                        {/* Rack pieces need a size, so they go to the bag from the rack itself. */}
                        {w.id.startsWith("rack-") ? (
                          <Link href={hrefForId(w.id)} className={styles.add} onClick={close}>
                            Choose a size
                          </Link>
                        ) : (
                          <button type="button" className={styles.add} onClick={() => addToBag(w)}>
                            Add to bag
                          </button>
                        )}
                        <button type="button" className={styles.remove} aria-label={`Remove ${w.name}`} onClick={() => toggleWish(w)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ))}

          {panel === "bag" &&
            (bag.length === 0 ? (
              empty("bag", "Your bag is empty", "Six yards of Kanchipuram silk would sit nicely in here.")
            ) : (
              <ul className={styles.lines}>
                {bag.map((l) => (
                  <li key={l.id}>
                    <Image src={l.img} alt="" width={160} height={200} sizes="90px" data-photo={photo(l.img)} />
                    <div>
                      <p>
                        <Link href={hrefForId(l.id)} onClick={close}>
                          {l.name}
                        </Link>
                      </p>
                      <b>{rupees(l.price * l.qty)}</b>
                      <div className={styles.row}>
                        <span className={styles.qty}>
                          <button type="button" aria-label={`One fewer ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)}>
                            <Icon name="minus" size={14} />
                          </button>
                          {l.qty}
                          <button type="button" aria-label={`One more ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)}>
                            <Icon name="plus" size={14} />
                          </button>
                        </span>
                        <button type="button" className={styles.remove} aria-label={`Remove ${l.name}`} onClick={() => setQty(l.id, 0)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
        </div>

        {panel === "bag" && bag.length > 0 && (
          <footer className={styles.foot}>
            <p>
              <span>
                Total
                <small>
                  {count} {count === 1 ? "piece" : "pieces"}
                </small>
              </span>
              <b>{rupees(total)}</b>
            </p>
            <div className={styles.actions}>
              <Link href="/cart" className="btn btn-plain" onClick={close}>
                View bag
              </Link>
              <Link href="/checkout" className="btn btn-maroon" onClick={close}>
                Checkout
                <i>
                  <Icon name="right" size={17} />
                </i>
              </Link>
            </div>
            <small>Free shipping on orders over ₹5,000 · Demo store, no payment is taken</small>
          </footer>
        )}
      </div>
    </dialog>
  );
}
