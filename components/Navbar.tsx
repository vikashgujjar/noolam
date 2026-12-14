"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { Logo } from "./Logo";
import styles from "./Navbar.module.css";
import { useStore } from "./Store";

/** `section` links scroll the home page; on other pages they lead back to it. */
const links = [
  { href: "/", label: "Home", section: "home" },
  { href: "/shop", label: "Shop" },
  { href: "/#look", label: "Try the Look", section: "look" },
  { href: "/#rack", label: "The Rack", section: "rack" },
  { href: "/shop/bridal", label: "Bridal" },
  { href: "/#muse", label: "The Muse", section: "muse" },
  { href: "/about", label: "Our Story" },
];
type NavLink = (typeof links)[number];

export function Navbar() {
  const { bag, wishlist, openPanel, user } = useStore();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [section, setSection] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const holdUntil = useRef(0); // until then, scrolling leaves the bar as it is
  const count = bag.reduce((n, l) => n + l.qty, 0);

  // A new page starts with the bar showing and the menu shut.
  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      if (performance.now() > holdUntil.current) setHidden(y > last && y > 240);
      last = y;
      if (window.location.pathname !== "/") return;
      const line = window.innerHeight * 0.45;
      let current = "home";
      for (const l of links) {
        const el = l.section ? document.getElementById(l.section) : null;
        if (el && el.getBoundingClientRect().top <= line) current = l.section!;
      }
      setSection(current);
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

  const isCurrent = (l: NavLink) => {
    if (onHome) return l.section === section;
    if (l.section) return false;
    if (l.href === "/shop") return (pathname.startsWith("/shop") && pathname !== "/shop/bridal") || pathname.startsWith("/product");
    return pathname === l.href || pathname.startsWith(`${l.href}/`);
  };

  // Jumping to a home section tucks the bar away so it never covers the heading it lands on.
  const jump = (l: NavLink) => {
    setOpen(false);
    if (onHome && l.section) {
      setHidden(l.section !== "home");
      holdUntil.current = performance.now() + 1200;
    }
  };

  return (
    <header ref={bar} className={styles.bar} data-hidden={hidden && !open}>
      <Link href="/" aria-label="NOOLAM home" className={styles.logo}>
        <Logo />
      </Link>
      <nav id="site-nav" className={styles.links} data-open={open} aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={onHome && l.section ? `#${l.section}` : l.href} aria-current={isCurrent(l) ? "true" : undefined} onClick={() => jump(l)}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className={styles.tools}>
        <Link href="/search" aria-label="Search" className={styles.tool}>
          <Icon name="search" />
        </Link>
        <Link href={user ? "/account" : "/login"} aria-label={user ? `Your account, ${user.name}` : "Sign in"} className={styles.tool} data-on={!!user}>
          <Icon name="user" />
        </Link>
        <button type="button" className={styles.tool} aria-label={`Wishlist, ${wishlist.length} saved`} onClick={() => openPanel("wishlist")}>
          <Icon name="heart" />
          {wishlist.length > 0 && <sup>{wishlist.length}</sup>}
        </button>
        <button type="button" className={styles.tool} id="bag-button" aria-label={`Bag, ${count} items`} onClick={() => openPanel("bag")}>
          <Icon name="bag" />
          {count > 0 && <sup key={count}>{count}</sup>}
        </button>
        <Link href="/contact" className={`btn btn-maroon ${styles.visit}`}>
          Visit the Store
          <i>
            <Icon name="right" size={17} />
          </i>
        </Link>
        <button
          type="button"
          className={`${styles.tool} ${styles.menu}`}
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
