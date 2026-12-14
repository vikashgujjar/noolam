"use client";

import type { InputHTMLAttributes } from "react";
import { STATES, isPhone, isPincode, stateForPincode } from "@/lib/india";
import type { Address } from "./Store";

export const blankAddress = (): Address => ({ id: "", label: "Home", name: "", phone: "", line1: "", line2: "", city: "", state: "Tamil Nadu", pincode: "" });

export type AddressErrors = Partial<Record<keyof Address, string>>;

export function checkAddress(a: Address): AddressErrors {
  const e: AddressErrors = {};
  if (!a.name.trim()) e.name = "Please enter the recipient’s name.";
  if (!isPhone(a.phone)) e.phone = "Enter a 10-digit mobile number.";
  if (!a.line1.trim()) e.line1 = "Please enter the house number and street.";
  if (!a.city.trim()) e.city = "Please enter the city.";
  if (!isPincode(a.pincode)) e.pincode = "Enter a 6-digit pincode.";
  return e;
}

/** Fields for an Indian delivery address, shared by checkout and the account's address book. */
export function AddressFields({ value: a, onChange, errors: shown = {}, prefix = "addr" }: { value: Address; onChange: (a: Address) => void; errors?: AddressErrors; prefix?: string }) {
  // Errors appear on submit and disappear as soon as the field is put right.
  const now = checkAddress(a);
  const errors = Object.fromEntries(Object.keys(shown).filter((k) => now[k as keyof Address]).map((k) => [k, now[k as keyof Address]])) as AddressErrors;
  const field = (key: keyof Address, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="field">
      {label}
      <input
        id={`${prefix}-${key}`}
        className="input"
        value={a[key]}
        onChange={(e) => {
          let v = e.target.value;
          if (key === "pincode" || key === "phone") v = v.replace(/\D/g, "").slice(0, key === "pincode" ? 6 : 10);
          // A complete pincode fills in the state; the shopper can still change it.
          const state = key === "pincode" ? stateForPincode(v) : undefined;
          onChange({ ...a, [key]: v, ...(state ? { state } : {}) });
        }}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${prefix}-${key}-error` : undefined}
        {...props}
      />
      {errors[key] && (
        <span id={`${prefix}-${key}-error`} className="error">
          {errors[key]}
        </span>
      )}
    </label>
  );
  return (
    <div className="form">
      <div className="form-row">
        {field("name", "Full name", { autoComplete: "name" })}
        {field("phone", "Mobile number", { autoComplete: "tel-national", inputMode: "tel", placeholder: "10-digit number" })}
      </div>
      {field("line1", "House, building and street", { autoComplete: "address-line1" })}
      {field("line2", "Area, landmark (optional)", { autoComplete: "address-line2" })}
      <div className="form-row">
        {field("pincode", "Pincode", { autoComplete: "postal-code", inputMode: "numeric", maxLength: 6, placeholder: "6 digits" })}
        {field("city", "City", { autoComplete: "address-level2" })}
        <label className="field">
          State
          <select id={`${prefix}-state`} className="input" value={a.state} onChange={(e) => onChange({ ...a, state: e.target.value })} autoComplete="address-level1">
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {stateForPincode(a.pincode) === a.state && <small>Filled in from your pincode</small>}
        </label>
      </div>
      <fieldset className="form-row" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="field" style={{ marginBottom: 8 }}>
          Save as
        </legend>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {["Home", "Work", "Other"].map((l) => (
            <label key={l} className="choice" style={{ padding: "10px 16px" }}>
              <input type="radio" name={`${prefix}-label`} checked={a.label === l} onChange={() => onChange({ ...a, label: l })} />
              {l}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function AddressText({ a }: { a: Address }) {
  return (
    <>
      <b>{a.name}</b> · {a.phone}
      <br />
      {a.line1}
      {a.line2 && `, ${a.line2}`}
      <br />
      {a.city}, {a.state} {a.pincode}
    </>
  );
}
