"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import styles from "./Preloader.module.css";

const SEEN = "noolam-seen";
const ARCH =
  "M101 28C96 45 80 56 62 68C45 78 30 92 30 116V134H19V152H10V338H192V152H183V134H172V116C172 92 157 78 140 68C122 56 106 45 101 28Z";
const INNER =
  "M101 37C97 49 85 58 68 69C50 80 38 94 38 116V136H27V154H19V330H183V154H175V136H165V116C165 94 152 80 134 69C117 58 105 49 101 37Z";
const FINIAL =
  "M101 6c2 3 2.6 4 2.6 5.2a2.6 2.6 0 0 1-5.2 0C98.4 10 99 9 101 6ZM97.5 13.4h7c1.5 1 1.5 3.6 0 4.8h-7c-1.5-1.2-1.5-3.8 0-4.8ZM96 19.2h10v1.8H96ZM94 22h14v2H94ZM100.4 24h1.2v6h-1.2Z";

/** Resolves when `p` settles or after `ms`, whichever comes first; a slow asset never holds the page. */
const within = (p: Promise<unknown>, ms: number) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(r, ms))]);

/**
 * Covers the first paint until the fonts, the hero photo and the page have loaded,
 * then lifts away like a curtain. Rendered on the server, so it is up before any script runs.
 */
/**
 * The loader belongs to the first paint of the home page only. If this document was opened on another page,
 * or the loader has already played, a client-side visit to the home page skips it.
 */
let played =
  typeof window !== "undefined" &&
  (() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    return !!nav && new URL(nav.name).pathname !== "/";
  })();

export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">(() => (played ? "gone" : "loading"));
  const bar = useRef<HTMLElement>(null);
  const count = useRef<HTMLElement>(null);

  useEffect(() => {
    if (played || document.documentElement.hasAttribute("data-seen")) {
      // Already welcomed in this tab: no loader, show the page straight away.
      played = true;
      document.documentElement.setAttribute("data-ready", "");
      setPhase("gone");
      return;
    }
    // Counted from the moment the page was requested, as that is when the loader first appeared.
    const start = 0;
    // Long enough for the arch to draw and the logo to rise, without holding the page back.
    const minimum = 1700;
    const hero = document.querySelector<HTMLImageElement>("#home img");
    const tasks = [
      document.fonts?.ready ?? Promise.resolve(),
      hero && !hero.complete ? hero.decode() : Promise.resolve(),
      document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })),
    ];
    let done = 0;
    tasks.forEach((t) => within(t, 6000).then(() => done++));

    let shown = 0;
    let raf = 0;
    let leave = 0;
    const tick = () => {
      // Time alone carries the thread most of the way; the last stretch waits for the real loading.
      const byTime = Math.min(1, (performance.now() - start) / minimum);
      const target = Math.min(byTime, 0.25 + (0.75 * done) / tasks.length);
      shown += (target - shown) * 0.2;
      if (target === 1 && shown > 0.985) shown = 1;
      bar.current?.style.setProperty("--progress", shown.toFixed(4));
      if (count.current) count.current.textContent = String(Math.round(shown * 100));
      if (shown < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      sessionStorage.setItem(SEEN, "1");
      played = true;
      document.documentElement.setAttribute("data-ready", "");
      setPhase("leaving");
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      leave = window.setTimeout(() => setPhase("gone"), still ? 0 : 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(leave);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={styles.loader} data-preloader data-leaving={phase === "leaving"} role="status" aria-label="Loading NOOLAM">
      <div className={styles.mark}>
        <svg className={styles.arch} viewBox="0 0 202 345" aria-hidden="true">
          <defs>
            <linearGradient id="loader-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3d88f" />
              <stop offset=".5" stopColor="#c08a2f" />
              <stop offset="1" stopColor="#f0cf83" />
            </linearGradient>
          </defs>
          <path d={ARCH} pathLength={1} className={styles.outer} />
          <path d={INNER} pathLength={1} className={styles.inner} />
          <path d={FINIAL} className={styles.finial} />
        </svg>
        <div className={styles.logo}>
          <Logo />
        </div>
      </div>
      <div className={styles.thread}>
        <span className={styles.line} aria-hidden="true">
          <i ref={bar} />
        </span>
        <p>
          <span>Weaving your drape</span>
          <span>
            <b ref={count}>0</b>%
          </span>
        </p>
      </div>
    </div>
  );
}
