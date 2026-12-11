"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import styles from "./Navbar.module.css";
import { useStore } from "./Store";

const links = [
  ["home", "Home"],
  ["look", "Try the Look"],
  ["silk", "Pick a Silk"],
  ["rack", "The Rack"],
  ["muse", "The Muse"],
  ["bridal", "Bridal"],
  ["weave", "The Weave"],
];

export function Navbar() {
  const { bag, wishlist, openPanel } = useStore();
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const holdUntil = useRef(0); // until then, scrolling leaves the bar as it is
  const count = bag.reduce((n, l) => n + l.qty, 0);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      if (performance.now() > holdUntil.current) setHidden(y > last && y > 240);
      last = y;
      const line = window.innerHeight * 0.45;
      let current = "home";
      for (const [id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    // Adding to the bag brings the bar back so the piece has somewhere to land, then tucks it away.
    let tuck = 0;
    const show = () => {
      holdUntil.current = performance.now() + 1600;
      setHidden(false);
      window.clearTimeout(tuck);
      tuck = window.setTimeout(() => {
        if (window.scrollY > 240 && !bar.current?.matches(":hover")) setHidden(true);
      }, 2800);
    };
    const hide = () => {
      holdUntil.current = performance.now() + 1200;
      setHidden(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("noolam:show-nav", show);
    window.addEventListener("noolam:hide-nav", hide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("noolam:show-nav", show);
      window.removeEventListener("noolam:hide-nav", hide);
      window.clearTimeout(tuck);
    };
  }, []);

  // Jumping to a section tucks the bar away so it never covers the heading it lands on.
  const jump = (id: string) => {
    setOpen(false);
    setHidden(id !== "home");
    holdUntil.current = performance.now() + 1200;
  };

  return (
    <header ref={bar} className={styles.bar} data-hidden={hidden && !open}>
      <a href="#home" aria-label="NOOLAM home" className={styles.logo}>
        <Logo />
      </a>
      <nav id="site-nav" className={styles.links} data-open={open} aria-label="Sections">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => jump(id)}>
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.tools}>
        <button type="button" aria-label={`Wishlist, ${wishlist.length} saved`} onClick={() => openPanel("wishlist")}>
          <Icon name="heart" />
          {wishlist.length > 0 && <sup>{wishlist.length}</sup>}
        </button>
        <button type="button" id="bag-button" aria-label={`Bag, ${count} items`} onClick={() => openPanel("bag")}>
          <Icon name="bag" />
          {count > 0 && <sup key={count}>{count}</sup>}
        </button>
        <a href="#store" className={`btn btn-maroon ${styles.visit}`}>
          Visit the Store
          <i>
            <Icon name="right" size={17} />
          </i>
        </a>
        <button
          type="button"
          className={styles.menu}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
