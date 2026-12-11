"use client";

import { useEffect } from "react";

/**
 * Drives the page's scroll effects; the look of each one lives in CSS.
 * - [data-reveal] gains [data-seen] the first time it scrolls into view.
 * - [data-scroll] gets --p: -1 just below the screen, 0 centred, 1 just above it.
 */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-seen", "");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not([data-seen])").forEach((el) => io.observe(el));
    root.setAttribute("data-fx", "");

    const linked = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const rects = linked.map((el) => el.getBoundingClientRect());
      linked.forEach((el, i) => {
        const { top, height } = rects[i];
        const p = (vh - 2 * top - height) / (vh + height);
        el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(4));
      });
    };
    const queue = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      root.removeAttribute("data-fx");
    };
  }, []);
  return null;
}
