"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { categoryBySlug, COUPONS, discount, FREE_SHIPPING_FROM, SHIPPING } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import { sku, specs } from "@/lib/productInfo";
import { Icon } from "./Icons";
import { RatingLink } from "./ProductExtras";
import styles from "./ProductView.module.css";
import { useStore } from "./Store";
import { WishButton } from "./WishButton";

const CARE: Record<string, string[]> = {
  jewellery: ["Gold-plated brass with semi-precious stones.", "Keep away from perfume, water and sweat.", "Store in the pouch it comes in, one piece per pouch."],
  default: [
    "Dry clean only for the first three washes.",
    "Store folded in a cotton or muslin cloth, never in plastic.",
    "Refold every few months so the zari does not crease in one place.",
    "Iron on a low setting, on the reverse.",
  ],
};

function describe(p: Product) {
  const cat = categoryBySlug(p.category)?.name.toLowerCase();
  switch (p.category) {
    case "jewellery":
      return `${p.name} is part of NOOLAM's temple jewellery, made to sit with Kanjivaram silk: gold-plated, set with coloured stones and finished by hand. ${p.note}.`;
    case "blouses":
      return `${p.name} is cut from silk that takes colour beautifully, ready to be stitched to your measurements. Pair it with any saree in the collection, or wear it as a contrast to a solid silk.`;
    case "bridal":
      return `${p.name} is woven for the muhurtham: heavy ${p.fabric.toLowerCase()} with a ${p.note.split(" · ")[1]?.toLowerCase() ?? "rich pallu"}, made to be handed down. Every bridal saree comes with an unstitched blouse piece.`;
    default:
      return `${p.name} is one of our ${cat}, woven on handlooms in Kanchipuram. ${p.fabric}, a body and border interlocked by hand, and an unstitched blouse piece in the same weave. Length 6.3 m including the 0.8 m blouse piece.`;
  }
}

const byDate = (days: number) => {
  const d = new Date();
  for (let left = days; left > 0; ) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--; // working days skip Sundays
  }
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
};

/** The top half of a product page: gallery on the left, choices and buying on the right. */
export function ProductView({ product: p }: { product: Product }) {
  const router = useRouter();
  const { addToBag, notify, user } = useStore();
  const [image, setImage] = useState(0);
  const [size, setSize] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [pincode, setPincode] = useState("");
  const [delivery, setDelivery] = useState<string | null>(null);
  const [tab, setTab] = useState<"details" | "care" | "shipping">("details");
  const main = useRef<HTMLImageElement>(null);
  // Pre-select the shopper's saved blouse size from their profile.
  const preset = useRef(false);
  const saved = user?.blouseSize;
  useEffect(() => {
    if (preset.current || !saved || !p.sizeRequired || !p.sizes?.includes(saved)) return;
    preset.current = true;
    setSize((s) => s ?? saved);
  }, [saved, p.sizeRequired, p.sizes]);
  const buyRow = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);
  const [copied, setCopied] = useState(false);
  const off = discount(p);

  // Once the buy buttons scroll out of view, a slim bar keeps them at the bottom of the screen.
  useEffect(() => {
    const el = buyRow.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const share = async () => {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${p.name} · NOOLAM`, text: p.note, url });
      } catch {}
      return;
    }
    await navigator.clipboard?.writeText(url);
    notify("Link copied");
  };
  const copyCode = async (code: string) => {
    await navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    notify(`Code ${code} copied. Apply it in your bag.`);
  };

  const item = size ? { ...p, id: `${p.id}-${size}`, name: `${p.name}, size ${size}` } : p;
  const canBuy = !p.sizeRequired || size !== null;

  const buy = (thenCheckout: boolean) => {
    if (!canBuy) {
      setSizeError(true);
      return;
    }
    addToBag(item, thenCheckout ? null : main.current, qty);
    if (thenCheckout) router.push("/checkout");
  };

  // Hovering the picture magnifies it where the cursor is.
  const zoom = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className={styles.view}>
      <div className={styles.gallery}>
        {p.images.length > 1 && (
          <div className={styles.thumbs} role="group" aria-label="Pictures">
            {p.images.map((src, i) => (
              <button key={src} type="button" aria-pressed={i === image} aria-label={`Picture ${i + 1}`} onClick={() => setImage(i)} data-cutout={p.cutout}>
                <Image src={src} alt="" width={160} height={200} sizes="90px" />
              </button>
            ))}
          </div>
        )}
        <div className={styles.main} data-cutout={p.cutout} onPointerMove={zoom}>
          <Image ref={main} key={p.images[image]} src={p.images[image]} alt={p.name} width={1000} height={1300} sizes="(max-width: 900px) 92vw, 46vw" preload />
          {p.badge && <span className={`badge ${off ? "" : "badge-gold"} ${styles.badge}`}>{p.badge}</span>}
        </div>
      </div>

      <div className={styles.info}>
        <p className="eyebrow">{categoryBySlug(p.category)?.name}</p>
        <div className={styles.titleRow}>
          <h1>{p.name}</h1>
          <button type="button" className={styles.share} onClick={share} aria-label={`Share ${p.name}`}>
            <Icon name="share" size={19} />
          </button>
        </div>
        <p className={styles.note}>{p.note}</p>
        <div className={styles.meta}>
          <RatingLink productId={p.id} />
          <span className="muted">Code {sku(p)}</span>
        </div>
        <p className={styles.price}>
          {rupees(p.price)}
          {p.mrp && (
            <>
              <s>{rupees(p.mrp)}</s>
              <span className="badge">{off}% off</span>
            </>
          )}
        </p>
        <small className="muted">Inclusive of all taxes</small>

        <div className={styles.offers}>
          <p className={styles.offersHead}>
            <Icon name="tag" size={17} /> Offers for you
          </p>
          <ul>
            {Object.entries(COUPONS).map(([code, c]) => (
              <li key={code}>
                <span>
                  <b>{c.label}.</b> Use code <code>{code}</code> in your bag: you’d pay {rupees(Math.round(p.price * (1 - c.rate)))}.
                </span>
                <button type="button" className="link" onClick={() => copyCode(code)}>
                  {copied ? "Copied" : "Copy"}
                </button>
              </li>
            ))}
            <li>
              <span>
                <b>Free shipping</b> on orders over {rupees(FREE_SHIPPING_FROM)}.
              </span>
            </li>
            <li>
              <span>
                <b>Cash on delivery</b> on orders up to ₹50,000.
              </span>
            </li>
          </ul>
        </div>

        <dl className={styles.facts}>
          <div>
            <dt>Fabric</dt>
            <dd>{p.fabric}</dd>
          </div>
          <div>
            <dt>Colour</dt>
            <dd>{p.colour}</dd>
          </div>
        </dl>

        {p.sizes && (
          <fieldset className={styles.sizes}>
            <legend>
              {p.category === "blouses" ? "Blouse size" : "Stitched blouse size"}
              {!p.sizeRequired && <small> (optional)</small>}
              {!!saved && size === saved && p.sizeRequired && <small> · your saved size</small>}
              <Link href="/size-guide" className="link">
                Size guide
              </Link>
            </legend>
            <div>
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={s === size}
                  onClick={() => {
                    setSize(s === size && !p.sizeRequired ? null : s);
                    setSizeError(false);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && (
              <p className="error" role="alert">
                Please choose a size first.
              </p>
            )}
          </fieldset>
        )}

        <div className={styles.buy} ref={buyRow}>
          <div className={styles.qty} role="group" aria-label="Quantity">
            <button type="button" aria-label="One fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty === 1}>
              <Icon name="minus" size={16} />
            </button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty === 10}>
              <Icon name="plus" size={16} />
            </button>
          </div>
          <button type="button" className="btn btn-maroon" onClick={() => buy(false)}>
            Add to bag
            <i>
              <Icon name="bag" size={19} />
            </i>
          </button>
          <WishButton item={p} className={styles.wish} size={20} />
        </div>
        <button type="button" className={`btn btn-white ${styles.now}`} onClick={() => buy(true)}>
          Buy it now
          <i>
            <Icon name="right" size={18} />
          </i>
        </button>

        <form
          className={styles.pin}
          onSubmit={(e) => {
            e.preventDefault();
            setDelivery(/^[1-9]\d{5}$/.test(pincode) ? pincode : "invalid");
          }}
        >
          <label htmlFor="pincode">Check delivery</label>
          <div>
            <input
              id="pincode"
              className="input"
              inputMode="numeric"
              maxLength={6}
              placeholder="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
            />
            <button type="submit" className="btn btn-plain">
              Check
            </button>
          </div>
          <div aria-live="polite">
            {delivery === "invalid" && <p className={styles.pinError}>Please enter a valid 6-digit pincode.</p>}
            {delivery && delivery !== "invalid" && (
              <ul className={styles.eta}>
                <li>
                  <Icon name="truck" size={18} /> Standard: get it by <b>{byDate(7)}</b> · {p.price * qty >= FREE_SHIPPING_FROM ? "Free" : rupees(SHIPPING.standard.fee)}
                </li>
                <li>
                  <Icon name="truck" size={18} /> Express: get it by <b>{byDate(3)}</b> · {rupees(SHIPPING.express.fee)}
                </li>
                <li>
                  <Icon name="check" size={18} /> Cash on delivery available to {delivery}
                </li>
              </ul>
            )}
          </div>
        </form>

        <ul className={styles.promises}>
          <li>
            <b>Handwoven</b> in Kanchipuram
          </li>
          <li>
            <b>Free shipping</b> over {rupees(FREE_SHIPPING_FROM)}
          </li>
          <li>
            <b>7-day</b> easy returns
          </li>
        </ul>

        <div className={styles.help}>
          <Link href="/contact">
            <Icon name="chat" size={18} /> Talk to a stylist
          </Link>
          <a href="#faq">
            <Icon name="search" size={18} /> Ask a question
          </a>
          <a href="#reviews">
            <Icon name="star" size={18} /> Reviews
          </a>
        </div>

        <div className={styles.tabs}>
          <div role="tablist" aria-label="About this piece">
            {(
              [
                ["details", "Details"],
                ["care", "Fabric & care"],
                ["shipping", "Shipping & returns"],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className={styles.panel}>
            {tab === "details" && (
              <>
                <p>{describe(p)}</p>
                <table className={styles.specs}>
                  <caption className="sr-only">Specifications</caption>
                  <tbody>
                    {specs(p).map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
            {tab === "care" && (
              <ul>
                {(CARE[p.category] ?? CARE.default).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            {tab === "shipping" && (
              <ul>
                <li>
                  Free standard shipping on orders over {rupees(FREE_SHIPPING_FROM)}; {rupees(SHIPPING.standard.fee)} below that.
                </li>
                <li>Express delivery in {SHIPPING.express.days} for {rupees(SHIPPING.express.fee)}.</li>
                <li>Unworn pieces with tags can be returned within 7 days of delivery. Stitched blouses cannot be returned.</li>
                <li>
                  <Link href="/shipping-returns" className="link">
                    Read the full policy
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className={styles.sticky} data-on={sticky} data-sticky-buy={sticky} aria-hidden={!sticky} inert={!sticky}>
        <span className={styles.stickyImg} data-cutout={p.cutout}>
          <Image src={p.img} alt="" width={80} height={100} />
        </span>
        <p>
          <b>{p.name}</b>
          <span>
            {rupees(p.price)}
            {size && ` · Size ${size}`}
          </span>
        </p>
        <button
          type="button"
          className="btn btn-maroon btn-sm"
          onClick={() => {
            if (!canBuy) {
              setSizeError(true);
              buyRow.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              return;
            }
            buy(false);
          }}
        >
          {canBuy ? "Add to bag" : "Choose size"}
          <i>
            <Icon name="bag" size={17} />
          </i>
        </button>
      </div>
    </div>
  );
}
