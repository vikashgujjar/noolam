"use client";

import Link from "next/link";
import { focusFirstError } from "@/lib/focusError";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FREE_SHIPPING_FROM, SHIPPING } from "@/lib/catalog";
import { isEmail } from "@/lib/india";
import { rupees } from "@/lib/money";
import { AddressFields, AddressText, blankAddress, checkAddress } from "./AddressForm";
import type { AddressErrors } from "./AddressForm";
import { COUPON_KEY, CouponField } from "./CartView";
import styles from "./CheckoutView.module.css";
import { Icon } from "./Icons";
import { OrderSummary } from "./OrderSummary";
import { totalsFor, useStore } from "./Store";
import type { Address, Delivery, Payment } from "./Store";

const PAYMENTS: { id: Payment; label: string; text: string }[] = [
  { id: "upi", label: "UPI", text: "Google Pay, PhonePe, Paytm or any UPI app" },
  { id: "card", label: "Credit or debit card", text: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net banking", text: "All major Indian banks" },
  { id: "cod", label: "Cash on delivery", text: "Pay when your silk arrives" },
];

const DRAFT_KEY = "noolam-checkout-draft";

export function CheckoutView() {
  const router = useRouter();
  const { ready, bag, user, addresses, saveAddress, placeOrder } = useStore();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [chosen, setChosen] = useState<string>("new");
  const [address, setAddress] = useState<Address>(blankAddress);
  const [errors, setErrors] = useState<AddressErrors>({});
  const [save, setSave] = useState(true);
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [payment, setPayment] = useState<Payment>("upi");
  const [coupon, setCoupon] = useState("");
  const [placing, setPlacing] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const [restored, setRestored] = useState(false);

  // Once the saved account has loaded, start from it, then from anything typed earlier in this session.
  useEffect(() => {
    if (!ready) return;
    setCoupon(sessionStorage.getItem(COUPON_KEY) ?? "");
    if (user) {
      setEmail(user.email);
      setAddress((a) => ({ ...a, name: a.name || user.name, phone: a.phone || user.phone }));
    }
    if (addresses.length) setChosen(addresses[0].id);
    try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
      if (d) {
        if (!user && d.email) setEmail(d.email);
        if (d.address) setAddress((a) => ({ ...a, ...d.address }));
        if (d.chosen && (d.chosen === "new" || addresses.some((a) => a.id === d.chosen))) setChosen(d.chosen);
        if (d.delivery) setDelivery(d.delivery);
        if (d.payment) setPayment(d.payment);
      }
    } catch {}
    setRestored(true);
    // Only on first load: later edits to the account shouldn't reset what is being typed.
  }, [ready]);

  // Keep what has been typed, so stepping back to the bag or out to sign in loses nothing.
  useEffect(() => {
    if (restored && !placing) sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ email, address, chosen, delivery, payment }));
  }, [restored, placing, email, address, chosen, delivery, payment]);

  const totals = totalsFor(bag, delivery, coupon);
  const freeStandard = totals.subtotal - totals.discount >= FREE_SHIPPING_FROM;

  if (!ready) return <div className="skeleton" />;
  if (!bag.length && !placing)
    return (
      <div className="empty card">
        <h2>Your bag is empty</h2>
        <p>Add a silk or two before checking out.</p>
        <Link href="/shop" className="btn btn-maroon btn-sm">
          Shop the collection
          <i>
            <Icon name="right" size={17} />
          </i>
        </Link>
      </div>
    );

  const submit = () => {
    const eErr = isEmail(email) ? "" : "Please enter a valid email address.";
    const ship = chosen === "new" ? address : addresses.find((a) => a.id === chosen);
    const aErr = chosen === "new" || !ship ? checkAddress(address) : {};
    setEmailError(eErr);
    setErrors(aErr);
    if (eErr || Object.keys(aErr).length || !ship) {
      if (eErr || Object.keys(aErr).length) focusFirstError();
      else top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setPlacing(true);
    let final = ship;
    if (chosen === "new") {
      final = { ...address, id: address.id || Math.random().toString(36).slice(2, 9) };
      if (user && save) saveAddress(final);
    }
    const order = placeOrder({ email: email.trim(), address: final, delivery, payment, coupon: coupon || undefined });
    sessionStorage.removeItem(COUPON_KEY);
    sessionStorage.removeItem(DRAFT_KEY);
    router.push(`/order/${order.id}`);
  };

  return (
    <div className={styles.layout} ref={top}>
      <form
        className={styles.steps}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <section className="card">
          <h2 className={styles.step}>
            <span>1</span> Contact
          </h2>
          {user ? (
            <p className={styles.signedIn}>
              Signed in as <b>{user.name}</b> · {user.email}
            </p>
          ) : (
            <>
              <label className="field">
                Email for your order updates
                <input
                  className="input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => (setEmail(e.target.value), emailError && setEmailError(""))}
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? "email-error" : undefined}
                />
                {emailError && (
                  <span id="email-error" className="error">
                    {emailError}
                  </span>
                )}
              </label>
              <p className={styles.aside}>
                Have an account?{" "}
                <Link href="/login?next=/checkout" className="link">
                  Sign in
                </Link>{" "}
                for faster checkout and to track this order.
              </p>
            </>
          )}
        </section>

        <section className="card">
          <h2 className={styles.step}>
            <span>2</span> Delivery address
          </h2>
          {addresses.length > 0 && (
            <div className={styles.choices}>
              {addresses.map((a) => (
                <label key={a.id} className="choice">
                  <input type="radio" name="address" checked={chosen === a.id} onChange={() => setChosen(a.id)} />
                  <span>
                    <span className="badge badge-gold">{a.label}</span>
                    <br />
                    <AddressText a={a} />
                  </span>
                </label>
              ))}
              <label className="choice">
                <input type="radio" name="address" checked={chosen === "new"} onChange={() => setChosen("new")} />
                <span>
                  <b>Deliver to a new address</b>
                </span>
              </label>
            </div>
          )}
          {chosen === "new" && (
            <div className={styles.newAddress}>
              <AddressFields value={address} onChange={setAddress} errors={errors} />
              {user && (
                <label className="check">
                  <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} />
                  Save this address to my account
                </label>
              )}
            </div>
          )}
        </section>

        <section className="card">
          <h2 className={styles.step}>
            <span>3</span> Delivery speed
          </h2>
          <div className={styles.choices}>
            {(Object.keys(SHIPPING) as Delivery[]).map((d) => {
              const fee = d === "standard" && freeStandard ? 0 : SHIPPING[d].fee;
              return (
                <label key={d} className="choice">
                  <input type="radio" name="delivery" checked={delivery === d} onChange={() => setDelivery(d)} />
                  <span className={styles.option}>
                    <b>{SHIPPING[d].label}</b>
                    <small>{SHIPPING[d].days}</small>
                  </span>
                  <b>{fee ? rupees(fee) : "Free"}</b>
                </label>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2 className={styles.step}>
            <span>4</span> Payment
          </h2>
          <p className="notice" style={{ marginBottom: 16 }}>
            This is a demo store. Placing an order here takes no payment and nothing is shipped; please don’t enter any real card details anywhere on this site.
          </p>
          <div className={styles.choices}>
            {PAYMENTS.map((p) => (
              <label key={p.id} className="choice">
                <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} />
                <span className={styles.option}>
                  <b>{p.label}</b>
                  <small>{p.text}</small>
                </span>
              </label>
            ))}
          </div>
        </section>

        <button type="submit" className={`btn btn-maroon btn-block ${styles.place}`} disabled={placing}>
          {placing ? "Placing your order…" : `Place order · ${rupees(totals.total)}`}
          <i>
            <Icon name="check" size={19} />
          </i>
        </button>
        <p className={styles.terms}>
          By placing your order you agree to our{" "}
          <Link href="/terms" className="link">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="link">
            privacy policy
          </Link>
          .
        </p>
      </form>

      <OrderSummary totals={totals} lines={bag} coupon={coupon}>
        <CouponField coupon={coupon} setCoupon={setCoupon} />
      </OrderSummary>
    </div>
  );
}
