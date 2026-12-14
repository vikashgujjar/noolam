"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { COUPONS, FREE_SHIPPING_FROM, SHIPPING } from "@/lib/catalog";
import type { Item } from "@/lib/data";

export type BagLine = Item & { qty: number };
type Panel = "bag" | "wishlist" | null;

export type User = {
  name: string;
  email: string;
  phone: string;
  since: string;
  /** Optional profile extras, kept in this browser only. */
  dob?: string;
  blouseSize?: number;
  updates?: { email: boolean; whatsapp: boolean };
};

export type Address = {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
};

export type Delivery = keyof typeof SHIPPING;
export type Payment = "upi" | "card" | "netbanking" | "cod";

export type Order = {
  id: string;
  date: string;
  email: string;
  lines: BagLine[];
  address: Address;
  delivery: Delivery;
  payment: Payment;
  coupon?: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

export type ToastAction = { label: string; run: () => void };

export type Totals = { subtotal: number; discount: number; shipping: number; total: number; count: number };

/** One pricing rule for the drawer, the cart and checkout. */
export function totalsFor(lines: BagLine[], delivery: Delivery = "standard", coupon?: string): Totals {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const rate = (coupon && COUPONS[coupon]?.rate) || 0;
  const discount = Math.round(subtotal * rate);
  const after = subtotal - discount;
  const base = delivery === "standard" && after >= FREE_SHIPPING_FROM ? 0 : SHIPPING[delivery].fee;
  const shipping = lines.length ? base : 0;
  return { subtotal, discount, shipping, total: after + shipping, count: lines.reduce((n, l) => n + l.qty, 0) };
}

type Store = {
  /** False until the saved bag, account and orders have been read from this browser. */
  ready: boolean;
  bag: BagLine[];
  wishlist: Item[];
  panel: Panel;
  openPanel: (p: Panel) => void;
  /** Adds an item; pass the pictured element to animate it dropping into the bag. */
  addToBag: (item: Item, from?: Element | null, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  toggleWish: (item: Item) => void;
  isWished: (id: string) => boolean;
  user: User | null;
  signIn: (user: Omit<User, "since"> & { since?: string }) => void;
  signOut: () => void;
  updateUser: (patch: Partial<User>) => void;
  addresses: Address[];
  saveAddress: (a: Address) => void;
  removeAddress: (id: string) => void;
  makeDefaultAddress: (id: string) => void;
  /** Sign out and forget the account, addresses and orders saved in this browser. */
  forgetAccount: () => void;
  orders: Order[];
  placeOrder: (o: Omit<Order, "id" | "date" | "lines" | "subtotal" | "discount" | "shipping" | "total">) => Order;
  notify: (text: string, action?: ToastAction) => void;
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

const newId = () => Math.random().toString(36).slice(2, 9);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wishlist, setWishlist] = useState<Item[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [panel, openPanel] = useState<Panel>(null);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<{ text: string; key: number; action?: ToastAction } | null>(null);
  const toastTimer = useRef(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (Array.isArray(saved?.bag)) setBag(saved.bag);
      if (Array.isArray(saved?.wishlist)) setWishlist(saved.wishlist);
      if (saved?.user?.email) setUser(saved.user);
      if (Array.isArray(saved?.addresses)) setAddresses(saved.addresses);
      if (Array.isArray(saved?.orders)) setOrders(saved.orders);
    } catch {
      // Unreadable storage just means starting fresh.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ bag, wishlist, user, addresses, orders }));
    } catch {
      // Private mode or full storage: everything still works for this visit.
    }
  }, [ready, bag, wishlist, user, addresses, orders]);

  const notify = useCallback((text: string, action?: ToastAction) => {
    setMessage(text);
    setToast({ text, key: Date.now(), action });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), action ? 5000 : 3200);
  }, []);

  const addToBag = useCallback((item: Item, from?: Element | null, qty = 1) => {
    const { id, name, price, img } = item;
    setBag((lines) =>
      lines.some((l) => l.id === id)
        ? lines.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
        : [...lines, { id, name, price, img, qty }],
    );
    notify(`${name} added to your bag`, { label: "View bag", run: () => openPanel("bag") });
    window.dispatchEvent(new Event("noolam:show-nav"));
    if (from) flyToBag(from, img);
  }, [notify]);

  const setQty = useCallback((id: string, qty: number) => {
    setBag((lines) => (qty < 1 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 10) } : l))));
  }, []);

  const toggleWish = useCallback((item: Item) => {
    const { id, name, price, img } = item;
    setWishlist((list) => (list.some((w) => w.id === id) ? list.filter((w) => w.id !== id) : [...list, { id, name, price, img }]));
  }, []);

  const signIn = useCallback((u: Omit<User, "since"> & { since?: string }) => {
    setUser({ ...u, since: u.since ?? new Date().toISOString() });
  }, []);
  const signOut = useCallback(() => setUser(null), []);
  const forgetAccount = useCallback(() => {
    setUser(null);
    setAddresses([]);
    setOrders([]);
  }, []);
  const updateUser = useCallback((patch: Partial<User>) => setUser((u) => (u ? { ...u, ...patch } : u)), []);

  const saveAddress = useCallback((a: Address) => {
    setAddresses((list) => (list.some((x) => x.id === a.id) ? list.map((x) => (x.id === a.id ? a : x)) : [...list, { ...a, id: a.id || newId() }]));
  }, []);
  const removeAddress = useCallback((id: string) => setAddresses((list) => list.filter((a) => a.id !== id)), []);
  const makeDefaultAddress = useCallback(
    (id: string) => setAddresses((list) => [...list.filter((a) => a.id === id), ...list.filter((a) => a.id !== id)]),
    [],
  );

  const placeOrder = useCallback<Store["placeOrder"]>(
    (o) => {
      const t = totalsFor(bag, o.delivery, o.coupon);
      const order: Order = {
        ...o,
        id: `NL${Date.now().toString().slice(-7)}`,
        date: new Date().toISOString(),
        lines: bag,
        subtotal: t.subtotal,
        discount: t.discount,
        shipping: t.shipping,
        total: t.total,
      };
      setOrders((list) => [order, ...list]);
      setBag([]);
      return order;
    },
    [bag],
  );

  const value = useMemo<Store>(
    () => ({
      ready,
      bag,
      wishlist,
      panel,
      openPanel,
      addToBag,
      setQty,
      toggleWish,
      isWished: (id) => wishlist.some((w) => w.id === id),
      user,
      signIn,
      signOut,
      updateUser,
      addresses,
      saveAddress,
      removeAddress,
      makeDefaultAddress,
      forgetAccount,
      orders,
      placeOrder,
      notify,
    }),
    [ready, bag, wishlist, panel, addToBag, setQty, toggleWish, user, signIn, signOut, updateUser, addresses, saveAddress, removeAddress, makeDefaultAddress, forgetAccount, orders, placeOrder, notify],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <p className="sr-only" role="status">
        {message}
      </p>
      {toast && (
        <div key={toast.key} className="toast" data-action={!!toast.action}>
          <span aria-hidden="true">{toast.text}</span>
          {toast.action && (
            <button
              type="button"
              onClick={() => {
                toast.action!.run();
                setToast(null);
              }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
      )}
    </Ctx.Provider>
  );
}
