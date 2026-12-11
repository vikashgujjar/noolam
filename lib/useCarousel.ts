"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Signed distance from `pos` to slide `i` on a loop of `n`, in [-n/2, n/2). */
const offset = (i: number, pos: number, n: number) => mod(i - pos + n / 2, n) - n / 2;

type Options = {
  count: number;
  start?: number;
  /** Drag distance, in px, that moves the carousel by one slide. */
  pxPerSlide: number;
  /** Writes styles for one slide. `d` is its signed distance from the centre. */
  place: (el: HTMLElement, d: number, stageWidth: number) => void;
  /** With `pinRef` on a wrapper whose first child is sticky, page scroll turns the carousel. */
  pin?: { steps: number; pxPerStep: number };
};

/**
 * Looping, spring-eased carousel. Slides are positioned by writing styles directly
 * in a rAF loop, so dragging never re-renders React; only the nearest index is state.
 */
export function useCarousel({ count, start = 0, pxPerSlide, place, pin }: Options) {
  const stage = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const pos = useRef(start);
  const target = useRef(start);
  const raf = useRef(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const scrolled = useRef(0); // slides contributed by page scroll while pinned
  const base = useRef(start); // target without that contribution
  const open = useRef(1); // how far the slides have fanned out, up to 1
  const drag = useRef({ active: false, moved: false, x: 0, from: 0, lastX: 0, lastT: 0, v: 0 });
  const placeRef = useRef(place);
  const [index, setIndex] = useState(start);
  const steps = pin?.steps ?? 0;
  const pxPerStep = pin?.pxPerStep ?? 1;

  const paint = useCallback(() => {
    const width = stage.current?.clientWidth ?? 0;
    slides.current.forEach((el, i) => el && placeRef.current(el, offset(i, pos.current, count) * open.current, width));
  }, [count]);

  const run = useCallback(() => {
    if (raf.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const gap = target.current - pos.current;
      const settled = still || Math.abs(gap) < 0.0015;
      pos.current = settled ? target.current : pos.current + gap * (1 - Math.exp(-dt * 8));
      paint();
      setIndex(mod(Math.round(pos.current), count));
      raf.current = settled ? 0 : requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [count, paint]);

  /** Every move that isn't page scroll goes through here, so scrolling carries on from it. */
  const moveTo = useCallback(
    (to: number) => {
      target.current = to;
      base.current = to - scrolled.current;
      run();
    },
    [run],
  );

  const step = useCallback(
    (by: number) => {
      moveTo(Math.round(target.current) + by);
    },
    [moveTo],
  );
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  const goTo = useCallback(
    (i: number) => {
      const from = Math.round(target.current);
      moveTo(from + Math.round(offset(i, from, count)));
    },
    [count, moveTo],
  );

  useIsoLayoutEffect(() => {
    placeRef.current = place;
    paint();
  });

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const pinned = pinRef.current?.firstElementChild as HTMLElement | null | undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let snap = 0;
    let frame = 0;

    const onScroll = () => {
      frame = 0;
      const vh = window.innerHeight;
      // Slides fan out from the centre as the stage rises into view.
      const t = still.matches ? 1 : Math.max(0, Math.min(1, (vh - el.getBoundingClientRect().top) / (vh * 0.65)));
      const opened = 0.3 + 0.7 * (1 - (1 - t) ** 2);
      if (opened !== open.current) {
        open.current = opened;
        paint();
      }
      if (!steps || !pinRef.current || !pinned) return;
      // A section taller than the window pins by its bottom edge, keeping the controls in view.
      const top = Math.min(0, vh - pinned.offsetHeight);
      pinned.style.top = `${top}px`;
      const sticky = getComputedStyle(pinned).position === "sticky";
      const s = sticky ? Math.max(0, Math.min(steps, (top - pinRef.current.getBoundingClientRect().top) / pxPerStep)) : 0;
      if (s === scrolled.current) return;
      scrolled.current = s;
      target.current = base.current + s;
      run();
      window.clearTimeout(snap);
      snap = window.setTimeout(() => {
        target.current = Math.round(target.current);
        run();
      }, 160);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(onScroll);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    const resize = new ResizeObserver(() => {
      paint();
      queue();
    });
    resize.observe(el);

    // Sideways trackpad scrolling moves the carousel directly.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      moveTo(target.current + e.deltaX / pxPerSlide);
      window.clearTimeout(snap);
      snap = window.setTimeout(() => moveTo(Math.round(target.current)), 140);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      resize.disconnect();
      el.removeEventListener("wheel", wheel);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
      window.clearTimeout(snap);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [moveTo, paint, pxPerSlide, pxPerStep, run, steps]);

  const endDrag = (e: PointerEvent) => {
    const s = drag.current;
    if (!s.active) return;
    s.active = false;
    if (!s.moved) return;
    // Holding still before letting go is a placement, not a flick.
    const v = e.timeStamp - s.lastT > 80 ? 0 : s.v;
    const flick = Math.max(-1, Math.min(1, (-v * 140) / pxPerSlide));
    moveTo(Math.round(target.current + flick));
  };

  const stageProps = {
    ref: stage,
    onPointerDown: (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag.current = { active: true, moved: false, x: e.clientX, from: target.current, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
    },
    onPointerMove: (e: PointerEvent) => {
      const s = drag.current;
      if (!s.active) return;
      const dx = e.clientX - s.x;
      if (!s.moved) {
        if (Math.abs(dx) < 6) return;
        s.moved = true;
        stage.current?.setPointerCapture(e.pointerId);
      }
      const dt = e.timeStamp - s.lastT;
      if (dt > 0) s.v = (e.clientX - s.lastX) / dt;
      s.lastX = e.clientX;
      s.lastT = e.timeStamp;
      moveTo(s.from - dx / pxPerSlide);
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onPointerLeave: () => {
      if (!drag.current.moved) drag.current.active = false;
    },
    // Touches start out captured by the slide itself; handing that over to the stage is not the end of a drag.
    onLostPointerCapture: (e: PointerEvent) => {
      if (e.target === e.currentTarget) endDrag(e);
    },
    // A drag that ends on a button must not also click it.
    onClickCapture: (e: MouseEvent) => {
      if (!drag.current.moved) return;
      drag.current.moved = false;
      e.preventDefault();
      e.stopPropagation();
    },
  };

  const slideRef = (i: number) => (el: HTMLElement | null) => {
    slides.current[i] = el;
  };

  return { index, pinRef, stageProps, slideRef, next, prev, goTo };
}

/** Linear interpolation through a table of values indexed by |d|. */
export const through = (table: number[], d: number) => {
  const a = Math.min(Math.abs(d), table.length - 1);
  const i = Math.min(Math.floor(a), table.length - 2);
  return table[i] + (table[i + 1] - table[i]) * (a - i);
};
