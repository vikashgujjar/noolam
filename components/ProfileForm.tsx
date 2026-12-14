"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { sizes } from "@/lib/data";
import { focusFirstError } from "@/lib/focusError";
import { isEmail, isPhone } from "@/lib/india";
import { leaveAccount } from "./AccountShell";
import { Icon } from "./Icons";
import styles from "./Account.module.css";
import { useStore, type User } from "./Store";

type Form = { name: string; email: string; phone: string; dob: string; blouseSize: string; updEmail: boolean; updWhatsapp: boolean };
type Errors = Partial<Record<keyof Form, string>>;

const fromUser = (u: User): Form => ({
  name: u.name,
  email: u.email,
  phone: u.phone,
  dob: u.dob ?? "",
  blouseSize: u.blouseSize ? String(u.blouseSize) : "",
  updEmail: u.updates?.email ?? false,
  updWhatsapp: u.updates?.whatsapp ?? false,
});

const today = () => new Date().toISOString().slice(0, 10);

function check(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!isEmail(f.email)) e.email = "Please enter a valid email address.";
  if (f.phone && !isPhone(f.phone)) e.phone = "Enter a 10-digit mobile number, or leave it blank.";
  else if (f.updWhatsapp && !f.phone) e.phone = "Add a mobile number to get WhatsApp updates.";
  if (f.dob && (f.dob > today() || f.dob < "1900-01-01")) e.dob = "Please enter a real date of birth.";
  return e;
}

/** /account/profile: edit personal details, fit and update preferences. Everything stays in this browser. */
export function ProfileForm() {
  const { user, updateUser, forgetAccount, notify } = useStore();
  const router = useRouter();
  const [form, setForm] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (user && !form) setForm(fromUser(user));
  }, [user, form]);

  const saved = user ? fromUser(user) : null;
  const dirty = !!form && !!saved && (Object.keys(form) as (keyof Form)[]).some((k) => form[k] !== saved[k]);

  // Warn before leaving the page with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Drop an error as soon as its field is fixed.
  useEffect(() => {
    if (!form) return;
    setErrors((prev) => {
      const now = check(form);
      const next: Errors = {};
      (Object.keys(prev) as (keyof Form)[]).forEach((k) => now[k] && (next[k] = now[k]));
      return Object.keys(next).length === Object.keys(prev).length ? prev : next;
    });
  }, [form]);

  if (!user || !form) return <div className="skeleton" style={{ minHeight: 420 }} />;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm({ ...form, [k]: v });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const err = check(form);
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    const phone = form.phone.replace(/\D/g, "").slice(-10);
    updateUser({
      name: form.name.trim().replace(/\s+/g, " "),
      email: form.email.trim().toLowerCase(),
      phone,
      dob: form.dob || undefined,
      blouseSize: form.blouseSize ? Number(form.blouseSize) : undefined,
      updates: { email: form.updEmail, whatsapp: form.updWhatsapp },
    });
    setForm(null); // re-read from the saved user
    notify("Your profile is saved.");
  };

  const field = (k: "name" | "email" | "phone", label: string, props: React.InputHTMLAttributes<HTMLInputElement>, hint?: string) => (
    <label className={`field${errors[k] ? " error" : ""}`}>
      {label}
      {k === "phone" ? (
        <span className={styles.prefixed}>
          <span aria-hidden="true">+91</span>
          <input className="input" value={form[k]} onChange={(e) => set(k, e.target.value.replace(/\D/g, "").slice(0, 10))} aria-invalid={!!errors[k]} {...props} />
        </span>
      ) : (
        <input className="input" value={form[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} {...props} />
      )}
      {errors[k] ? <span className="error">{errors[k]}</span> : hint && <small>{hint}</small>}
    </label>
  );

  return (
    <>
      <header className={styles.hello}>
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="title">
            Your <span className="grad">profile.</span>
          </h1>
        </div>
        <p className="muted">Keep your details up to date so orders and delivery updates reach you.</p>
      </header>

      <form className={styles.profile} onSubmit={save} noValidate>
        <section className="card">
          <div className={styles.sectionHead}>
            <h2>Personal details</h2>
            <p className="muted">Used on your orders and invoices.</p>
          </div>
          <div className="form">
            {field("name", "Full name", { type: "text", autoComplete: "name", required: true })}
            <div className="form-row">
              {field("email", "Email", { type: "email", autoComplete: "email", required: true }, "Order confirmations are sent here.")}
              {field("phone", "Mobile number", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "98765 43210" }, "For the courier on delivery day.")}
            </div>
            <div className="form-row">
              <label className={`field${errors.dob ? " error" : ""}`}>
                <span>
                  Date of birth <small>(optional)</small>
                </span>
                <input className="input" type="date" max={today()} min="1900-01-01" autoComplete="bday" value={form.dob} onChange={(e) => set("dob", e.target.value)} aria-invalid={!!errors.dob} />
                {errors.dob && <span className="error">{errors.dob}</span>}
              </label>
              <label className="field">
                <span>
                  Usual blouse size <small>(optional)</small>
                </span>
                <select className="input" value={form.blouseSize} onChange={(e) => set("blouseSize", e.target.value)}>
                  <option value="">Not sure yet</option>
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <small>
                  We pre-select it on blouses. <Link href="/size-guide" className="link">Size guide</Link>
                </small>
              </label>
            </div>
          </div>
        </section>

        <section className="card">
          <div className={styles.sectionHead}>
            <h2>Updates</h2>
            <p className="muted">Choose how we keep in touch. You can change this any time.</p>
          </div>
          <div className={styles.toggles}>
            <label className={styles.toggle}>
              <input type="checkbox" checked={form.updEmail} onChange={(e) => set("updEmail", e.target.checked)} />
              <span>
                <b>New weaves by email</b>
                <small>A short note when a new collection comes off the loom.</small>
              </span>
            </label>
            <label className={styles.toggle}>
              <input type="checkbox" checked={form.updWhatsapp} onChange={(e) => set("updWhatsapp", e.target.checked)} />
              <span>
                <b>Order updates on WhatsApp</b>
                <small>Dispatch and delivery messages to your mobile number.</small>
              </span>
            </label>
          </div>
          <p className={styles.note}>This is a demo store: preferences are saved in this browser and no messages are sent.</p>
        </section>

        <div className={`${styles.saveBar}${dirty ? ` ${styles.saveBarOn}` : ""}`}>
          <p aria-live="polite">{dirty ? "You have unsaved changes." : "All changes saved."}</p>
          <div>
            <button
              type="button"
              className="btn btn-plain"
              disabled={!dirty}
              onClick={() => {
                setForm(fromUser(user));
                setErrors({});
              }}
            >
              Discard
            </button>
            <button type="submit" className="btn btn-maroon btn-sm" disabled={!dirty}>
              Save changes
            </button>
          </div>
        </div>
      </form>

      <section className={`card ${styles.danger}`}>
        <div className={styles.sectionHead}>
          <h2>Remove account from this browser</h2>
          <p className="muted">Signs you out and deletes your profile, saved addresses and order history from this device. Your bag and wishlist stay.</p>
        </div>
        <button
          type="button"
          className="btn btn-plain"
          onClick={() => {
            if (!confirm("Remove your NOOLAM account, addresses and orders from this browser? This can’t be undone.")) return;
            leaveAccount();
            forgetAccount();
            notify("Your account was removed from this browser.");
            router.push("/");
          }}
        >
          <Icon name="close" size={16} /> Remove my account
        </button>
      </section>
    </>
  );
}
