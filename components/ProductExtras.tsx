"use client";

import Link from "next/link";
import { focusFirstError } from "@/lib/focusError";
import { useEffect, useId, useState } from "react";
import { productBySlug, type Product } from "@/lib/catalog";
import { isEmail } from "@/lib/india";
import { faqs } from "@/lib/productInfo";
import { useLocal } from "@/lib/useLocal";
import { Icon } from "./Icons";
import { ProductCard } from "./ProductCard";
import styles from "./ProductExtras.module.css";
import { useStore } from "./Store";

/* ---------- Stored in this browser ---------- */
type Review = { id: string; product: string; rating: number; title: string; text: string; name: string; occasion: string; date: string; verified: boolean };
type Question = { id: string; product: string; question: string; name: string; email: string; date: string };
const NO_REVIEWS: Review[] = [];
const NO_QUESTIONS: Question[] = [];
const NO_RECENT: string[] = [];
const REVIEWS_KEY = "noolam-reviews-v1";
const QUESTIONS_KEY = "noolam-questions-v1";
const RECENT_KEY = "noolam-recent-v1";

const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
const uid = () => Math.random().toString(36).slice(2, 10);

function useReviews(productId: string) {
  const [all, setAll, ready] = useLocal(REVIEWS_KEY, NO_REVIEWS);
  const list = all.filter((r) => r.product === productId);
  const avg = list.length ? list.reduce((n, r) => n + r.rating, 0) / list.length : 0;
  return { list, avg, ready, setAll };
}

/** Five stars filled to `value`, for display. */
export function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className={styles.stars} style={{ "--fill": `${(value / 5) * 100}%`, "--size": `${size}px` } as React.CSSProperties} role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      <span>
        {[0, 1, 2, 3, 4].map((i) => (
          <Icon key={i} name="star" size={size} />
        ))}
      </span>
      <span aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Icon key={i} name="star" size={size} fill="currentColor" />
        ))}
      </span>
    </span>
  );
}

/** The small rating line under the product name. */
export function RatingLink({ productId }: { productId: string }) {
  const { list, avg, ready } = useReviews(productId);
  if (!ready) return <span className={styles.ratingLink} />;
  return (
    <a href="#reviews" className={styles.ratingLink}>
      {list.length ? (
        <>
          <Stars value={avg} size={16} /> <b>{avg.toFixed(1)}</b> · {list.length} {list.length === 1 ? "review" : "reviews"}
        </>
      ) : (
        <>
          <Stars value={0} size={16} /> Be the first to review
        </>
      )}
    </a>
  );
}

/* ---------- Ratings & reviews ---------- */
const OCCASIONS = ["Wedding", "Festival", "Reception", "Temple visit", "Gift", "Everyday", "Other"];

export function Reviews({ product: p }: { product: Product }) {
  const { user, orders, notify } = useStore();
  const { list, avg, ready, setAll } = useReviews(p.id);
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState<"new" | "high" | "low">("new");
  const [f, setF] = useState({ rating: 0, hover: 0, title: "", text: "", name: "", occasion: "", agree: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const starsId = useId();
  const bought = orders.some((o) => o.lines.some((l) => l.id === p.id || l.id.startsWith(`${p.id}-`)));

  const counts = [5, 4, 3, 2, 1].map((n) => list.filter((r) => r.rating === n).length);
  const sorted = [...list].sort((a, b) => (sort === "new" ? b.date.localeCompare(a.date) : sort === "high" ? b.rating - a.rating : a.rating - b.rating));

  const start = () => {
    setF((v) => ({ ...v, name: v.name || user?.name || "" }));
    setOpen(true);
    requestAnimationFrame(() => document.getElementById("review-form")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const check = (v: typeof f) => {
    const err: Record<string, string> = {};
    if (!v.rating) err.rating = "Please choose a star rating.";
    if (v.title.trim().length < 3) err.title = "Add a short headline.";
    if (v.text.trim().length < 20) err.text = "Tell us a little more: at least 20 characters.";
    if (v.name.trim().length < 2) err.name = "Please enter your name.";
    if (!v.agree) err.agree = "Please confirm this is your own honest review.";
    return err;
  };
  // Shown errors go away as soon as their field is put right.
  useEffect(() => {
    setErrors((e) => {
      if (!Object.keys(e).length) return e;
      const now = check(f);
      return Object.fromEntries(Object.keys(e).filter((k) => now[k]).map((k) => [k, now[k]]));
    });
  }, [f]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = check(f);
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    const r: Review = { id: uid(), product: p.id, rating: f.rating, title: f.title.trim(), text: f.text.trim(), name: f.name.trim(), occasion: f.occasion, date: new Date().toISOString(), verified: bought };
    setAll((all) => [r, ...all]);
    setF({ rating: 0, hover: 0, title: "", text: "", name: f.name, occasion: "", agree: false });
    setOpen(false);
    notify("Thank you for your review.");
  };
  const shown = f.hover || f.rating;

  return (
    <section id="reviews" className={styles.section}>
      <header className="page-head">
        <div>
          <p className="eyebrow">Ratings & reviews</p>
          <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
            What our <span className="grad">patrons say.</span>
          </h2>
        </div>
      </header>

      <div className={styles.reviews}>
        <aside className={styles.summary}>
          <p className={styles.avg}>{ready && list.length ? avg.toFixed(1) : "–"}</p>
          <Stars value={ready ? avg : 0} size={22} />
          <p className="muted">{ready && list.length ? `Based on ${list.length} ${list.length === 1 ? "review" : "reviews"}` : "No reviews yet"}</p>
          <ul className={styles.bars}>
            {counts.map((c, i) => (
              <li key={i}>
                <span>{5 - i} ★</span>
                <i style={{ "--w": `${list.length ? (c / list.length) * 100 : 0}%` } as React.CSSProperties} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-maroon btn-block btn-sm" onClick={start} aria-expanded={open} aria-controls="review-form">
            Write a review
            <i>
              <Icon name="edit" size={16} />
            </i>
          </button>
          <p className={styles.small}>Reviews in this demo are saved only in your browser. On a live store they would be checked before going up.</p>
        </aside>

        <div className={styles.list}>
          {open && (
            <form id="review-form" className={`card form ${styles.form}`} onSubmit={submit} noValidate>
              <div className={styles.formHead}>
                <h3 className="card-title">Review {p.name}</h3>
                <button type="button" className="round" aria-label="Close the review form" onClick={() => setOpen(false)}>
                  <Icon name="close" size={18} />
                </button>
              </div>
              <fieldset className={styles.rate} aria-describedby={errors.rating ? `${starsId}-e` : undefined}>
                <legend>Your rating</legend>
                <div onMouseLeave={() => setF({ ...f, hover: 0 })}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} onMouseEnter={() => setF({ ...f, hover: n })} data-on={n <= shown}>
                      <input type="radio" name={`${starsId}-rating`} value={n} checked={f.rating === n} onChange={() => setF({ ...f, rating: n })} aria-invalid={n === 1 && !!errors.rating} />
                      <Icon name="star" size={32} fill="currentColor" />
                      <span className="sr-only">
                        {n} {n === 1 ? "star" : "stars"}
                      </span>
                    </label>
                  ))}
                  <span className={styles.rateWord}>{["", "Poor", "Fair", "Good", "Very good", "Excellent"][shown]}</span>
                </div>
                {errors.rating && (
                  <span id={`${starsId}-e`} className="error">
                    {errors.rating}
                  </span>
                )}
              </fieldset>
              <label className="field">
                Headline
                <input className="input" value={f.title} maxLength={80} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="e.g. The zari is even richer in person" aria-invalid={!!errors.title} />
                {errors.title && <span className="error">{errors.title}</span>}
              </label>
              <label className="field">
                Your review
                <textarea className="input" rows={5} maxLength={1500} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder="How did the silk feel and drape? Was the colour true to the photos?" aria-invalid={!!errors.text} />
                {errors.text && <span className="error">{errors.text}</span>}
              </label>
              <div className="form-row">
                <label className="field">
                  Name shown with your review
                  <input className="input" autoComplete="given-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!errors.name} />
                  {errors.name && <span className="error">{errors.name}</span>}
                </label>
                <label className="field">
                  Worn for <small>(optional)</small>
                  <select className="input" value={f.occasion} onChange={(e) => setF({ ...f, occasion: e.target.value })}>
                    <option value="">Choose…</option>
                    {OCCASIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="field" style={{ fontWeight: 400 }}>
                <span className="check">
                  <input type="checkbox" checked={f.agree} onChange={(e) => setF({ ...f, agree: e.target.checked })} aria-invalid={!!errors.agree} />
                  This is my own honest opinion of a piece I have seen or worn.
                </span>
                {errors.agree && <span className="error">{errors.agree}</span>}
              </label>
              <button type="submit" className="btn btn-maroon btn-sm">
                Submit review
                <i>
                  <Icon name="right" size={16} />
                </i>
              </button>
            </form>
          )}

          {ready && list.length > 0 ? (
            <>
              <div className={styles.listBar}>
                <p className="muted">
                  {list.length} {list.length === 1 ? "review" : "reviews"}
                </p>
                <label>
                  <span className="sr-only">Sort reviews</span>
                  <select className="input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                    <option value="new">Newest first</option>
                    <option value="high">Highest rated</option>
                    <option value="low">Lowest rated</option>
                  </select>
                </label>
              </div>
              <ul className={styles.items}>
                {sorted.map((r) => (
                  <li key={r.id}>
                    <div className={styles.itemHead}>
                      <Stars value={r.rating} size={16} />
                      <h4>{r.title}</h4>
                    </div>
                    <p>{r.text}</p>
                    <footer>
                      <span className={styles.avatar} aria-hidden="true">
                        {r.name[0]?.toUpperCase()}
                      </span>
                      <b>{r.name}</b>
                      {r.verified && (
                        <span className={styles.verified}>
                          <Icon name="check" size={13} strokeWidth={2.6} /> Verified buyer
                        </span>
                      )}
                      {r.occasion && <span className="muted">· Worn for {r.occasion.toLowerCase()}</span>}
                      <span className="muted">· {day(r.date)}</span>
                      <button
                        type="button"
                        className="link"
                        onClick={() => {
                          if (confirm("Delete this review?")) setAll((all) => all.filter((x) => x.id !== r.id));
                        }}
                      >
                        Delete
                      </button>
                    </footer>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            !open && (
              <div className={styles.none}>
                <Stars value={0} size={30} />
                <h3>No reviews yet</h3>
                <p>Have you worn {p.name}? Tell other brides and silk lovers how it felt, draped and photographed.</p>
                <button type="button" className="btn btn-plain" onClick={start}>
                  Be the first to review
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQs and ask a question ---------- */
export function ProductFaq({ product: p }: { product: Product }) {
  const { user, notify } = useStore();
  const [all, setAll, ready] = useLocal(QUESTIONS_KEY, NO_QUESTIONS);
  const mine = all.filter((q) => q.product === p.id);
  const [f, setF] = useState({ question: "", name: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const name = f.name || user?.name || "";
  const email = f.email || user?.email || "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.question.trim().length < 10) err.question = "Please write your question in a little more detail.";
    if (name.trim().length < 2) err.name = "Please enter your name.";
    if (!isEmail(email)) err.email = "We need an email to send the answer to.";
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    setAll((list) => [{ id: uid(), product: p.id, question: f.question.trim(), name: name.trim(), email: email.trim(), date: new Date().toISOString() }, ...list]);
    setF({ ...f, question: "" });
    notify("Question noted. This demo doesn’t send it anywhere.");
  };

  return (
    <section id="faq" className={styles.section}>
      <header className="page-head">
        <div>
          <p className="eyebrow">Questions & answers</p>
          <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
            Before you <span className="grad">drape.</span>
          </h2>
        </div>
        <p>
          Answers about this piece. More in our{" "}
          <Link href="/faq" className="link">
            full FAQ
          </Link>
          .
        </p>
      </header>
      <div className={styles.faq}>
        <div className="faq-group">
          {faqs(p).map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
          {ready &&
            mine.map((q) => (
              <details key={q.id}>
                <summary>{q.question}</summary>
                <div>
                  <span className="badge badge-gold">Awaiting answer</span> Asked by {q.name} on {day(q.date)}. On the live store our stylists would reply to {q.email} within a day and add the answer here.
                </div>
              </details>
            ))}
        </div>
        <form className={`card form ${styles.ask}`} onSubmit={submit} noValidate>
          <span className={styles.askIcon} aria-hidden="true">
            <Icon name="chat" size={24} />
          </span>
          <h3 className="card-title">Ask a question</h3>
          <p className="muted">Ask about colour, drape, blouse or delivery. A stylist replies within one working day.</p>
          <label className="field">
            Your question
            <textarea className="input" rows={4} value={f.question} onChange={(e) => setF({ ...f, question: e.target.value })} placeholder="Could I see the pallu in daylight?" aria-invalid={!!errors.question} />
            {errors.question && <span className="error">{errors.question}</span>}
          </label>
          <label className="field">
            Name
            <input className="input" autoComplete="name" value={name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!errors.name} />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>
          <label className="field">
            Email
            <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!errors.email} />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
          <button type="submit" className="btn btn-maroon btn-block btn-sm">
            Send question
            <i>
              <Icon name="mail" size={16} />
            </i>
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------- Recently viewed ---------- */
export function RecentlyViewed({ slug }: { slug: string }) {
  const [recent, setRecent, ready] = useLocal(RECENT_KEY, NO_RECENT);
  // Remember this visit, most recent first. The list shown is the one from before this visit.
  const [before, setBefore] = useState<string[] | null>(null);
  useEffect(() => {
    if (!ready || before) return;
    setBefore(recent.filter((s) => s !== slug));
    setRecent((list) => [slug, ...list.filter((s) => s !== slug)].slice(0, 12));
  }, [ready, before, recent, slug, setRecent]);

  const items = (before ?? []).map(productBySlug).filter((p): p is Product => !!p).slice(0, 5);
  if (!items.length) return null;
  return (
    <section className={styles.section}>
      <header className="page-head">
        <div>
          <p className="eyebrow">Your browsing</p>
          <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
            Recently <span className="grad grad-deep">viewed.</span>
          </h2>
        </div>
        <button type="button" className="link" onClick={() => (setRecent([slug]), setBefore([]))}>
          Clear history
        </button>
      </header>
      <ul className="products">
        {items.map((q) => (
          <li key={q.id}>
            <ProductCard product={q} />
          </li>
        ))}
      </ul>
    </section>
  );
}
