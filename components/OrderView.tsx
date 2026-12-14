"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { hrefForId, ORDER_STEPS, orderProgress, PAYMENT_LABELS, SHIPPING } from "@/lib/catalog";
import { rupees } from "@/lib/money";
import { AddressText } from "./AddressForm";
import { Icon } from "./Icons";
import { OrderSummary } from "./OrderSummary";
import styles from "./OrderView.module.css";
import { useStore } from "./Store";
import type { Order } from "./Store";

const day = (d: Date | string) => new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long" });

/** Progress from "placed" to "delivered", as a row of gold steps. */
export function OrderTimeline({ order }: { order: Order }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const { step, eta } = orderProgress(order.date, order.delivery, now ?? new Date(order.date).getTime());
  return (
    <div className={styles.timeline}>
      <p>
        {step >= 4 ? "Delivered" : `Arriving by ${day(eta)}`} · {SHIPPING[order.delivery].label} delivery
      </p>
      <ol>
        {ORDER_STEPS.map((s, i) => (
          <li key={s} data-done={i <= step} aria-current={i === step ? "step" : undefined}>
            <i>{i <= step && <Icon name="check" size={14} strokeWidth={2.6} />}</i>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function OrderView({ id }: { id: string }) {
  const { ready, orders, user } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!ready) return <div className="skeleton" />;
  if (!order)
    return (
      <div className="empty card">
        <h2>We couldn’t find that order</h2>
        <p>Orders in this demo are kept in the browser they were placed from. Check the order number, or look it up on the tracking page.</p>
        <Link href="/track-order" className="btn btn-maroon btn-sm">
          Track an order
          <i>
            <Icon name="right" size={17} />
          </i>
        </Link>
      </div>
    );

  const fresh = Date.now() - new Date(order.date).getTime() < 10 * 60_000;
  return (
    <>
      <header className={styles.head}>
        <span className={styles.seal} aria-hidden="true">
          <Icon name="check" size={34} strokeWidth={2} />
        </span>
        <p className="eyebrow">Order {order.id}</p>
        <h1 className="title">{fresh ? <>Thank you, your silk is <span className="grad">on its way.</span></> : <>Order <span className="grad">{order.id}</span></>}</h1>
        <p className="lede">
          Placed on {day(order.date)}. {fresh && <>A confirmation would be sent to {order.email}; as this is a demo store, no email goes out and nothing is shipped.</>}
        </p>
      </header>

      <OrderTimeline order={order} />

      <div className={styles.grid}>
        <section className="card">
          <h2>Pieces</h2>
          <ul className={styles.lines}>
            {order.lines.map((l) => (
              <li key={l.id}>
                <Link href={hrefForId(l.id)} className={styles.thumb}>
                  <Image src={l.img} alt="" width={160} height={200} sizes="72px" />
                </Link>
                <span>
                  <Link href={hrefForId(l.id)}>{l.name}</Link>
                  <small>
                    {l.qty} × {rupees(l.price)}
                  </small>
                </span>
                <b>{rupees(l.qty * l.price)}</b>
              </li>
            ))}
          </ul>
          <div className={styles.meta}>
            <div>
              <h3>Delivering to</h3>
              <p>
                <AddressText a={order.address} />
              </p>
            </div>
            <div>
              <h3>Payment</h3>
              <p>{PAYMENT_LABELS[order.payment]}</p>
              <h3>Contact</h3>
              <p>{order.email}</p>
            </div>
          </div>
        </section>
        <OrderSummary
          title="Payment summary"
          coupon={order.coupon}
          totals={{ subtotal: order.subtotal, discount: order.discount, shipping: order.shipping, total: order.total, count: order.lines.reduce((n, l) => n + l.qty, 0) }}
        >
          <Link href="/shop" className="btn btn-maroon btn-block">
            Continue shopping
            <i>
              <Icon name="right" size={17} />
            </i>
          </Link>
          {user ? (
            <Link href="/account/orders" className="btn btn-plain">
              View all my orders
            </Link>
          ) : (
            <Link href="/register" className="btn btn-plain">
              Create an account to track orders
            </Link>
          )}
        </OrderSummary>
      </div>
    </>
  );
}
