"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { rackFilters, rackItems } from "@/lib/data";
import type { RackFilter } from "@/lib/data";
import { rupees } from "@/lib/money";
import styles from "./Rack.module.css";
import { RackDetail } from "./RackDetail";

const matching = (filter: RackFilter) => (filter === "All pieces" ? rackItems : rackItems.filter((r) => r.tags.includes(filter)));

export function Rack() {
  const [filter, setFilter] = useState<RackFilter>("Silk Sarees");
  const [hover, setHover] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [width, setWidth] = useState(1400);
  const [arrived, setArrived] = useState(false); // hangers run onto the rail when it first scrolls into view
  const scroller = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const hangers = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setArrived(true);
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const shown = matching(filter);
  const gap = Math.min(150, (width - 150) / Math.max(1, shown.length));
  const spread = Math.min(84, width * 0.07);
  const baseX = (i: number) => (i - (shown.length - 1) / 2) * gap;
  const active = shown.findIndex((r) => r.id === hover);
  const open = shown.findIndex((r) => r.id === openId);
  const caption = shown[active];

  // Hit-test against resting positions, so hangers sliding aside never cause flicker.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round((e.clientX - r.left - r.width / 2) / gap + (shown.length - 1) / 2);
    setHover(shown[i]?.id ?? null);
  };

  const close = () => {
    const id = openId;
    setOpenId(null);
    // The rail is inert until the next render, so hand focus back after it.
    if (id) requestAnimationFrame(() => hangers.current.get(id)?.focus({ preventScroll: true }));
  };

  return (
    <section id="rack" className={styles.section} data-detail={open >= 0}>
      <header className={styles.head} inert={open >= 0}>
        <p className="eyebrow" data-reveal>
          The Collection
        </p>
        <h2 className="title" data-reveal="title">
          Every silk, <span className="grad grad-back">on the rail.</span>
        </h2>
        <div className={styles.filters} data-reveal role="group" aria-label="Filter the rack">
          {rackFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => {
                setFilter(f);
                setHover(null);
                scroller.current?.scrollTo({ left: 0 });
              }}
            >
              {f} <span>{matching(f).length}</span>
            </button>
          ))}
        </div>
      </header>

      <div className={styles.rack} inert={open >= 0}>
        {/* On touch screens the rail keeps a finger's width per hanger and swipes sideways. */}
        <div className={styles.scroller} ref={scroller}>
          <div
            className={styles.rail}
            ref={rail}
            style={{ "--need": `${150 + shown.length * 58}px` } as CSSProperties}
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            <span className={styles.rod} data-in={arrived} aria-hidden="true" />
            {rackItems.map((item, n) => {
              const i = shown.indexOf(item);
              const on = arrived && i >= 0;
              const shift = on && active >= 0 && i !== active ? Math.sign(i - active) * spread : 0;
              // Filtered-out hangers run off whichever end of the rail they are nearer.
              const x = on ? baseX(i) + shift : (n < rackItems.length / 2 ? -1 : 1) * (width / 2 + 160);
              return (
                <button
                  key={item.id}
                  type="button"
                  ref={(el) => {
                    if (el) hangers.current.set(item.id, el);
                    else hangers.current.delete(item.id);
                  }}
                  className={styles.hanger}
                  data-on={on}
                  data-active={on && i === active}
                  style={{ transform: `translateX(${x}px)`, zIndex: i === active ? 60 : i + 1 }}
                  tabIndex={on ? 0 : -1}
                  aria-hidden={!on}
                  aria-label={`${item.name}, ${rupees(item.price)}. View details`}
                  onFocus={(e) => e.target.matches(":focus-visible") && setHover(item.id)}
                  onClick={(e) => {
                    e.currentTarget.closest("section")?.scrollIntoView(); // the detail fills the screen from the section's top
                    setOpenId(shown[active]?.id ?? item.id);
                    window.dispatchEvent(new Event("noolam:hide-nav")); // it would cover the Close button
                  }}
                >
                  <Image src={item.img} alt="" width={960} height={960} sizes="460px" draggable={false} />
                </button>
              );
            })}
          </div>
        </div>
        <p className={styles.caption} data-show={!!caption}>
          {caption ? (
            `${caption.name} · ${rupees(caption.price)}`
          ) : (
            <>
              <span className={styles.forMouse}>Hover a hanger, click to lift it off the rail</span>
              <span className={styles.forTouch}>Swipe the rail, tap a hanger to lift it off</span>
            </>
          )}
        </p>
      </div>

      <footer className={styles.foot}>
        <span>
          Explore the collection · {shown.length} {shown.length === 1 ? "piece" : "pieces"}
        </span>
        <span>AI-generated studio imagery · Demo collection</span>
      </footer>

      {open >= 0 && (
        <RackDetail
          key={openId}
          item={shown[open]}
          fromX={baseX(open)}
          onClose={close}
          onStep={(by) => setOpenId(shown[(open + by + shown.length) % shown.length].id)}
        />
      )}
    </section>
  );
}
