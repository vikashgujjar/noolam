"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { colourSwatch } from "@/lib/catalog";
import type { Feature } from "@/lib/categoryContent";
import type { CategorySlug, Product } from "@/lib/catalog";
import { Icon } from "./Icons";
import { ProductCard } from "./ProductCard";
import styles from "./ShopView.module.css";

const PRICES = [
  { id: "u5", label: "Under ₹5,000", test: (p: number) => p < 5000 },
  { id: "5-20", label: "₹5,000 – ₹20,000", test: (p: number) => p >= 5000 && p < 20000 },
  { id: "20-35", label: "₹20,000 – ₹35,000", test: (p: number) => p >= 20000 && p < 35000 },
  { id: "35", label: "₹35,000 and above", test: (p: number) => p >= 35000 },
];

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a: Product, b: Product) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a: Product, b: Product) => b.price - a.price },
  name: { label: "Name: A to Z", fn: (a: Product, b: Product) => a.name.localeCompare(b.name) },
};
type Sort = keyof typeof SORTS;

/** The browsing grid for "all" and for each category: category tabs, filters and sorting. */
const PAGE = 24;

type State = { colours: string[]; prices: string[]; offer: boolean; sort: Sort; limit: number };
const DEFAULTS: State = { colours: [], prices: [], offer: false, sort: "featured", limit: PAGE };

function fromParams(q: URLSearchParams): State {
  const list = (k: string) => q.get(k)?.split(",").filter(Boolean) ?? [];
  const sort = q.get("sort") as Sort | null;
  const limit = Number(q.get("show"));
  return {
    colours: list("colour"),
    prices: list("price").filter((id) => PRICES.some((r) => r.id === id)),
    offer: q.get("offer") === "1",
    sort: sort && sort in SORTS ? sort : "featured",
    limit: limit > PAGE ? Math.min(limit, 500) : PAGE,
  };
}

function toQuery(s: State) {
  const q = new URLSearchParams();
  if (s.colours.length) q.set("colour", s.colours.join(","));
  if (s.prices.length) q.set("price", s.prices.join(","));
  if (s.offer) q.set("offer", "1");
  if (s.sort !== "featured") q.set("sort", s.sort);
  if (s.limit > PAGE) q.set("show", String(s.limit));
  const str = q.toString();
  return str ? `?${str}` : "";
}

type Props = { products: Product[]; current?: CategorySlug; feature?: Feature };

/** Reads the filters from the address, so Back from a product returns to the same grid. Wrap in <Suspense>. */
export function ShopViewFromUrl(props: Props) {
  const q = useSearchParams();
  return <ShopView {...props} initial={fromParams(new URLSearchParams(q.toString()))} />;
}

export function ShopView({ products, feature, initial = DEFAULTS }: Props & { initial?: State }) {
  const [colours, setColours] = useState<string[]>(initial.colours);
  const [prices, setPrices] = useState<string[]>(initial.prices);
  const [offer, setOffer] = useState(initial.offer);
  const [sort, setSort] = useState<Sort>(initial.sort);
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(initial.limit);

  // Mirror the choices in the address bar without adding history entries or moving the page.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const url = `${location.pathname}${toQuery({ colours, prices, offer, sort, limit })}`;
    if (url !== location.pathname + location.search) history.replaceState(history.state, "", url);
  }, [colours, prices, offer, sort, limit]);

  const available = useMemo(() => [...new Set(products.map((p) => p.colour))].sort(), [products]);
  const shown = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!colours.length || colours.includes(p.colour)) &&
        (!prices.length || PRICES.some((r) => prices.includes(r.id) && r.test(p.price))) &&
        (!offer || !!p.mrp),
    );
    return sort === "featured" ? list : [...list].sort(SORTS[sort].fn);
  }, [products, colours, prices, offer, sort]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const active = colours.length + prices.length + (offer ? 1 : 0);
  const clear = () => {
    setColours([]);
    setPrices([]);
    setOffer(false);
  };
  const chips = [
    ...colours.map((c) => ({ key: `c-${c}`, label: c, remove: () => toggle(colours, setColours, c) })),
    ...prices.map((id) => ({ key: `p-${id}`, label: PRICES.find((r) => r.id === id)!.label, remove: () => toggle(prices, setPrices, id) })),
    ...(offer ? [{ key: "offer", label: "On offer", remove: () => setOffer(false) }] : []),
  ];
  // The editorial tile sits after the sixth piece, while the grid is unfiltered and unsorted.
  const showFeature = !!feature && !active && sort === "featured" && shown.length > 6;
  const visible = shown.slice(0, limit);

  return (
    <>
      <div id="collection" className={styles.bar}>
        <button type="button" className={styles.filterToggle} aria-expanded={open} aria-controls="filters" onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" size={18} /> Filters {active > 0 && <span>{active}</span>}
        </button>
        <p>
          {shown.length} {shown.length === 1 ? "piece" : "pieces"}
        </p>
        <label className={styles.sort}>
          <span>Sort by</span>
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {Object.entries(SORTS).map(([k, s]) => (
              <option key={k} value={k}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.layout}>
        <aside id="filters" className={styles.filters} data-open={open} aria-label="Filters">
          <div className={styles.filtersHead}>
            <h2>Filters</h2>
            {active > 0 && (
              <button type="button" className="link" onClick={clear}>
                Clear all
              </button>
            )}
          </div>
          <fieldset>
            <legend>Colour</legend>
            <div className={styles.swatches}>
              {available.map((c) => (
                <label key={c} className={styles.swatch}>
                  <input type="checkbox" checked={colours.includes(c)} onChange={() => toggle(colours, setColours, c)} />
                  <i style={{ background: colourSwatch[c] }} />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            {PRICES.map((r) => (
              <label key={r.id} className="check">
                <input type="checkbox" checked={prices.includes(r.id)} onChange={() => toggle(prices, setPrices, r.id)} />
                {r.label}
              </label>
            ))}
          </fieldset>
          {products.some((p) => p.mrp) && (
            <fieldset>
              <legend>Offers</legend>
              <label className="check">
                <input type="checkbox" checked={offer} onChange={(e) => setOffer(e.target.checked)} />
                On offer
              </label>
            </fieldset>
          )}
          <button type="button" className={`btn btn-maroon btn-sm ${styles.done}`} onClick={() => setOpen(false)}>
            Show {shown.length} pieces
          </button>
        </aside>

        <div>
          {chips.length > 0 && (
            <ul className={styles.chips} aria-label="Active filters">
              {chips.map((c) => (
                <li key={c.key}>
                  <button type="button" onClick={c.remove} aria-label={`Remove filter: ${c.label}`}>
                    {c.label} <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" className="link" onClick={clear}>
                  Clear all
                </button>
              </li>
            </ul>
          )}
          {shown.length ? (
            <>
              <ul className="products">
                {visible.map((p, i) => (
                  <FragmentWithFeature key={p.id} at={i} show={showFeature} feature={feature}>
                    <li>
                      <ProductCard product={p} preload={i < 4} />
                    </li>
                  </FragmentWithFeature>
                ))}
              </ul>
              {shown.length > PAGE && (
                <div className={styles.more}>
                  <p>
                    Showing {Math.min(limit, shown.length)} of {shown.length}
                  </p>
                  <span className={styles.progress} style={{ "--p": `${(Math.min(limit, shown.length) / shown.length) * 100}%` } as React.CSSProperties} />
                  {limit < shown.length && (
                    <button type="button" className="btn btn-plain" onClick={() => setLimit((l) => l + PAGE)}>
                      Show more
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="empty">
              <h2>Nothing matches yet</h2>
              <p>Try fewer filters, or browse another category.</p>
              <button type="button" className="btn btn-plain" onClick={clear}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function FragmentWithFeature({ at, show, feature, children }: { at: number; show: boolean; feature?: Feature; children: React.ReactNode }) {
  return (
    <>
      {children}
      {show && feature && at === 5 && (
        <li className={styles.feature}>
          <Link href={feature.href}>
            <Image src={feature.img} alt="" fill sizes="(max-width: 700px) 92vw, 40vw" />
            <span className={styles.featureText}>
              <small>{feature.eyebrow}</small>
              <b>{feature.title}</b>
              <span>{feature.text}</span>
              <em>
                {feature.cta} <Icon name="right" size={16} />
              </em>
            </span>
          </Link>
        </li>
      )}
    </>
  );
}
