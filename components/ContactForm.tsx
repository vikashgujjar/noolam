"use client";

import { useState } from "react";
import { focusFirstError } from "@/lib/focusError";
import { isEmail } from "@/lib/india";
import { Icon } from "./Icons";
import { useStore } from "./Store";

const TOPICS = ["A question about a silk", "An order I’ve placed", "Returns or exchange", "Bridal appointment", "Something else"];

export function ContactForm() {
  const { user, notify } = useStore();
  const [f, setF] = useState({ name: "", email: "", topic: TOPICS[0], order: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const name = f.name || user?.name || "";
  const email = f.email || user?.email || "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = "Please enter your name.";
    if (!isEmail(email)) err.email = "Please enter a valid email address.";
    if (f.message.trim().length < 10) err.message = "Tell us a little more, so we can help.";
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    setSent(true);
    notify("Message noted. This demo doesn’t send it anywhere.");
  };

  if (sent)
    return (
      <div className="card empty">
        <h2>Thank you, {name.split(" ")[0]}.</h2>
        <p>On the live store, we’d reply to {email} within one working day. This demo doesn’t send messages anywhere.</p>
        <button type="button" className="btn btn-plain" onClick={() => (setSent(false), setF({ ...f, message: "", order: "" }))}>
          Send another message
        </button>
      </div>
    );

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };
  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>Write to us</h2>
      <div className="form-row">
        <label className="field">
          Name
          <input className="input" autoComplete="name" value={name} onChange={set("name")} aria-invalid={!!errors.name} />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>
        <label className="field">
          Email
          <input className="input" type="email" autoComplete="email" value={email} onChange={set("email")} aria-invalid={!!errors.email} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          About
          <select className="input" value={f.topic} onChange={set("topic")}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Order number <small>(if you have one)</small>
          <input className="input" value={f.order} onChange={set("order")} placeholder="NL1234567" />
        </label>
      </div>
      <label className="field">
        Message
        <textarea className="input" rows={6} value={f.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <span className="error">{errors.message}</span>}
      </label>
      <button type="submit" className="btn btn-maroon btn-block">
        Send message
        <i>
          <Icon name="mail" size={18} />
        </i>
      </button>
    </form>
  );
}
