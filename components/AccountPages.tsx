"use client";

import Image from "next/image";
import { focusFirstError } from "@/lib/focusError";
import Link from "next/link";
import { useEffect, useState } from "react";
import { orderProgress, ORDER_STEPS } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import { AddressFields, blankAddress, checkAddress, type AddressErrors } from "./AddressForm";
import { Icon } from "./Icons";
import styles from "./Account.module.css";
import { useStore, type Address, type Order } from "./Store";

const date = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  return now;
}

function OrderRow({ order, now }: { order: Order; now: number | null }) {
  const { step } = orderProgress(order.date, order.delivery, now ?? new Date(order.date).getTime());
  const pieces = order.lines.reduce((n, l) => n + l.qty, 0);
  return (
    <li className={styles.order}>
      <div className={styles.thumbs} aria-hidden="true">
        {order.lines.slice(0, 3).map((l) => (
          <span key={l.id}>
            <Image src={l.img} alt="" width={56} height={70} />
          </span>
        ))}
      </div>
      <div>
        <h3>Order {order.id}</h3>
        <p>
          {date(order.date)} · {pieces} {pieces === 1 ? "piece" : "pieces"}
        </p>
        <p className={styles.status}>{ORDER_STEPS[step]}</p>
      </div>
      <div className={styles.orderEnd}>
        <strong className="price">{rupees(order.total)}</strong>
        <Link href={`/order/${order.id}`} className="btn btn-plain">
          View order
        </Link>
      </div>
    </li>
  );
}

function NoOrders() {
  return (
    <div className="empty card">
      <h2>No orders yet</h2>
      <p>When you order a silk, you can follow it here from our loom house to your door.</p>
      <Link href="/shop" className="btn btn-maroon btn-sm">
        Shop the collection
        <i>
          <Icon name="right" size={17} />
        </i>
      </Link>
    </div>
  );
}

export function AccountOverview() {
  const { user, orders, addresses, wishlist } = useStore();
  const now = useNow();
  if (!user) return null;

  return (
    <>
      <header className={styles.hello}>
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="title">
            Vanakkam, <span className="grad">{user.name.split(" ")[0]}.</span>
          </h1>
        </div>
        <p className="muted">Member since {date(user.since)}</p>
      </header>

      <div className={styles.stats}>
        <Link href="/account/orders">
          <strong>{orders.length}</strong>
          <span>Orders</span>
        </Link>
        <Link href="/account/wishlist">
          <strong>{wishlist.length}</strong>
          <span>In wishlist</span>
        </Link>
        <Link href="/account/addresses">
          <strong>{addresses.length}</strong>
          <span>Saved addresses</span>
        </Link>
      </div>

      <section className="card">
        <div className={styles.cardHead}>
          <h2>Profile</h2>
          <Link href="/account/profile" className="link">
            <Icon name="edit" size={16} /> Edit profile
          </Link>
        </div>
        <dl className={styles.dl}>
          <div>
            <dt>Name</dt>
            <dd>{user.name}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Mobile</dt>
            <dd>{user.phone ? `+91 ${user.phone}` : <span className="muted">Not added</span>}</dd>
          </div>
        </dl>
      </section>

      <section>
        <div className={styles.cardHead}>
          <h2 className="card-title">Recent orders</h2>
          {orders.length > 2 && (
            <Link href="/account/orders" className="link">
              See all {orders.length}
            </Link>
          )}
        </div>
        {orders.length ? (
          <ul className={styles.orders}>
            {orders.slice(0, 2).map((o) => (
              <OrderRow key={o.id} order={o} now={now} />
            ))}
          </ul>
        ) : (
          <NoOrders />
        )}
      </section>
    </>
  );
}

export function OrderList() {
  const { orders } = useStore();
  const now = useNow();
  return (
    <>
      <header className={styles.hello}>
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="title">
            Your <span className="grad">orders.</span>
          </h1>
        </div>
      </header>
      {orders.length ? (
        <ul className={styles.orders}>
          {orders.map((o) => (
            <OrderRow key={o.id} order={o} now={now} />
          ))}
        </ul>
      ) : (
        <NoOrders />
      )}
    </>
  );
}

export function AddressBook() {
  const { addresses, saveAddress, removeAddress, makeDefaultAddress, notify } = useStore();
  const [draft, setDraft] = useState<Address | null>(null);
  const [errors, setErrors] = useState<AddressErrors>({});

  const open = (a: Address) => {
    setDraft(a);
    setErrors({});
    requestAnimationFrame(() => document.getElementById("address-editor")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const err = checkAddress(draft);
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    saveAddress(draft);
    notify(draft.id ? "Address updated." : "Address saved.");
    setDraft(null);
  };

  return (
    <>
      <header className={styles.hello}>
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="title">
            Saved <span className="grad">addresses.</span>
          </h1>
        </div>
        <p className="muted">
          {addresses.length
            ? "Your default address is picked first at checkout. You can change it there for any order."
            : "Save an address once and pick it at checkout with one tap."}
        </p>
      </header>

      <ul className={styles.addresses}>
        {addresses.map((a, i) => (
          <li key={a.id} className={`${styles.address} ${i === 0 ? styles.isDefault : ""}`}>
            <header>
              <span className="badge badge-gold">
                <Icon name="pin" size={13} /> {a.label}
              </span>
              {i === 0 && <span className={styles.defaultTag}>Default</span>}
            </header>
            <div className={styles.addrBody}>
              <p className={styles.addrName}>{a.name}</p>
              <p>
                {a.line1}
                {a.line2 && `, ${a.line2}`}
                <br />
                {a.city}, {a.state} – {a.pincode}
              </p>
              <p className={styles.addrPhone}>
                <span>Mobile</span> {a.phone}
              </p>
            </div>
            <footer>
              <button type="button" className="link" onClick={() => open(a)}>
                Edit
              </button>
              <button
                type="button"
                className="link"
                onClick={() => {
                  if (confirm(`Remove the ${a.label} address for ${a.name}?`)) {
                    removeAddress(a.id);
                    notify("Address removed.");
                  }
                }}
              >
                Remove
              </button>
              {i > 0 && (
                <button
                  type="button"
                  className={`link ${styles.makeDefault}`}
                  onClick={() => {
                    makeDefaultAddress(a.id);
                    notify(`${a.label} is now your default address.`);
                  }}
                >
                  Make default
                </button>
              )}
            </footer>
          </li>
        ))}
        <li>
          <button type="button" className={styles.add} onClick={() => open(blankAddress())}>
            <i>
              <Icon name="plus" size={22} />
            </i>
            <b>Add a new address</b>
            <small>Home, work or family</small>
          </button>
        </li>
      </ul>

      {draft && (
        <section className="card" id="address-editor" style={{ scrollMarginTop: 120 }}>
          <h2 style={{ marginBottom: 18 }}>{draft.id ? "Edit address" : "New address"}</h2>
          <form className="form" onSubmit={save} noValidate>
            <AddressFields value={draft} onChange={setDraft} errors={errors} />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-maroon btn-sm">
                Save address
              </button>
              <button type="button" className="btn btn-plain" onClick={() => setDraft(null)}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
