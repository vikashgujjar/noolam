"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Item } from "@/lib/data";

export type BagLine = Item & { qty: number };
type Panel = "bag" | "wishlist" | null;

type Store = {
  bag: BagLine[];
  wishlist: Item[];
  panel: Panel;
  openPanel: (p: Panel) => void;
  /** Adds an item; pass the pictured element to animate it dropping into the bag. */
  addToBag: (item: Item, from?: Element | null) => void;
  setQty: (id: string, qty: number) => void;
  toggleWish: (item: Item) => void;
  isWished: (id: string) => boolean;
};

const Ctx = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(Ctx);
  if (!store) throw new Error("useStore must be used inside <StoreProvider>");
  return store;
}

const KEY = "noolam-store-v1";

function flyToBag(from: Element, src: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bag = document.getElementById("bag-button")?.getBoundingClientRect();
  const a = from.getBoundingClientRect();
  if (!bag || !a.width) return;
  const ghost = new Image();
  ghost.src = src;
  ghost.alt = "";
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${a.left}px`,
    top: `${a.top}px`,
    width: `${a.width}px`,
    height: `${a.height}px`,
    objectFit: "contain",
    zIndex: "90",
    pointerEvents: "none",
  });
  document.body.append(ghost);
  const dx = bag.left + bag.width / 2 - (a.left + a.width / 2);
  // The navbar may still be sliding in, so aim for its resting place.
  const dy = 62 - (a.top + a.height / 2);
  ghost
    .animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 70}px) scale(.55) rotate(-6deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(.05) rotate(10deg)`, opacity: 0.4 },
      ],
      { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" },
    )
    .finished.finally(() => ghost.remove());
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wishlist, setWishlist] = useState<Item[]>([]);
  const [panel, openPanel] = useState<Panel>(null);
  const [message, setMessage] = useState("");
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (Array.isArray(saved?.bag)) setBag(saved.bag);
      if (Array.isArray(saved?.wishlist)) setWishlist(saved.wishlist);
    } catch {
      // Unreadable storage just means starting with an empty bag.
    }
  }, []);

  useEffect(() => {
    // Skip the first run, which happens before the saved bag has been applied.
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ bag, wishlist }));
    } catch {
      // Private mode or full storage: the bag still works for this visit.
    }
  }, [bag, wishlist]);

  const addToBag = useCallback((item: Item, from?: Element | null) => {
    const { id, name, price, img } = item;
    setBag((lines) =>
      lines.some((l) => l.id === id)
        ? lines.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { id, name, price, img, qty: 1 }],
    );
    setMessage(`${name} added to your bag`);
    window.dispatchEvent(new Event("noolam:show-nav"));
    if (from) flyToBag(from, img);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setBag((lines) => (qty < 1 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty } : l))));
  }, []);

  const toggleWish = useCallback((item: Item) => {
    const { id, name, price, img } = item;
    setWishlist((list) => (list.some((w) => w.id === id) ? list.filter((w) => w.id !== id) : [...list, { id, name, price, img }]));
  }, []);

  const value = useMemo<Store>(
    () => ({
      bag,
      wishlist,
      panel,
      openPanel,
      addToBag,
      setQty,
      toggleWish,
      isWished: (id) => wishlist.some((w) => w.id === id),
    }),
    [bag, wishlist, panel, addToBag, setQty, toggleWish],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <p className="sr-only" role="status">
        {message}
      </p>
    </Ctx.Provider>
  );
}
