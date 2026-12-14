"use client";

import Link from "next/link";
import { focusFirstError } from "@/lib/focusError";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { isEmail, isPhone } from "@/lib/india";
import { Icon } from "./Icons";
import { useStore } from "./Store";

type Mode = "login" | "register" | "forgot";

/** Only same-site paths are followed after signing in. */
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/account");

const nameFromEmail = (email: string) =>
  email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const { signIn, notify, user } = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", agree: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [show, setShow] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
    setErrors((er) => (er[k] ? { ...er, [k]: "" } : er));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!isEmail(form.email)) err.email = "Please enter a valid email address.";
    if (mode !== "forgot" && form.password.length < 8) err.password = "Use at least 8 characters.";
    if (mode === "register") {
      if (form.name.trim().length < 2) err.name = "Please enter your name.";
      if (form.phone && !isPhone(form.phone)) err.phone = "Enter a 10-digit mobile number, or leave it blank.";
      if (form.confirm !== form.password) err.confirm = "The passwords don’t match.";
      if (!form.agree) err.agree = "Please accept the terms to continue.";
    }
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    if (mode === "forgot") {
      setSent(true);
      return;
    }
    // Demo accounts live only in this browser: the password is checked for length and never stored.
    const sameUser = user?.email.toLowerCase() === form.email.trim().toLowerCase();
    signIn({
      name: mode === "register" ? form.name.trim() : sameUser ? user!.name : nameFromEmail(form.email),
      email: form.email.trim(),
      phone: mode === "register" ? form.phone.replace(/\D/g, "").slice(-10) : sameUser ? user!.phone : "",
      since: sameUser ? user!.since : undefined,
    });
    notify(mode === "register" ? "Welcome to NOOLAM. Your account is ready." : "Welcome back.");
    router.push(next);
  };

  const field = (k: "name" | "email" | "phone" | "password" | "confirm", label: string, type: string, auto: string, hint?: string) => (
    <div className="field">
      <label htmlFor={`auth-${k}`}>{label}</label>
      {hint && <small id={`${k}-hint`}>{hint}</small>}
      <span style={{ position: "relative", display: "block" }}>
        <input
          id={`auth-${k}`}
          className="input"
          type={type === "password" && show ? "text" : type}
          autoComplete={auto}
          value={form[k]}
          onChange={set(k)}
          aria-invalid={!!errors[k]}
          aria-describedby={[hint && `${k}-hint`, errors[k] && `${k}-error`].filter(Boolean).join(" ") || undefined}
          style={k === "password" ? { paddingRight: 70 } : undefined}
        />
        {k === "password" && (
          <button type="button" className="link" style={{ position: "absolute", right: 16, top: "50%", translate: "0 -50%", fontSize: 14 }} onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>
            {show ? "Hide" : "Show"}
          </button>
        )}
      </span>
      {errors[k] && (
        <span id={`${k}-error`} className="error">
          {errors[k]}
        </span>
      )}
    </div>
  );

  if (sent)
    return (
      <div className="form">
        <p className="notice">
          If an account exists for {form.email}, a reset link would be on its way. This demo store doesn’t send emails, so you can simply sign in again with any password.
        </p>
        <Link href="/login" className="btn btn-maroon btn-block">
          Back to sign in
          <i>
            <Icon name="right" size={17} />
          </i>
        </Link>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {mode === "register" && field("name", "Full name", "text", "name")}
      {field("email", "Email", "email", "email")}
      {mode === "register" && field("phone", "Mobile number (optional)", "tel", "tel-national", "For delivery updates")}
      {mode !== "forgot" && field("password", "Password", "password", mode === "register" ? "new-password" : "current-password", mode === "register" ? "At least 8 characters" : undefined)}
      {mode === "register" && field("confirm", "Confirm password", "password", "new-password")}

      {mode === "login" && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <label className="check">
            <input type="checkbox" defaultChecked /> Keep me signed in
          </label>
          <Link href="/forgot-password" className="link" style={{ fontSize: 14.5 }}>
            Forgot password?
          </Link>
        </div>
      )}
      {mode === "register" && (
        <label className="field" style={{ fontWeight: 400 }}>
          <span className="check">
            <input type="checkbox" checked={form.agree} onChange={set("agree")} aria-invalid={!!errors.agree} />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="link">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="link">
                privacy policy
              </Link>
              .
            </span>
          </span>
          {errors.agree && <span className="error">{errors.agree}</span>}
        </label>
      )}

      <button type="submit" className="btn btn-maroon btn-block">
        {mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}
        <i>
          <Icon name="right" size={17} />
        </i>
      </button>
      <p className="notice">Demo accounts are kept only in this browser. Passwords are never stored or sent anywhere, so please don’t reuse a real one.</p>
    </form>
  );
}
