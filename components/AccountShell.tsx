"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Icon } from "./Icons";
import styles from "./Account.module.css";
import { useStore } from "./Store";

const NAV = [
  { href: "/account", label: "Overview", icon: "user" },
  { href: "/account/profile", label: "Profile", icon: "edit" },
  { href: "/account/orders", label: "Orders", icon: "box" },
  { href: "/account/addresses", label: "Addresses", icon: "pin" },
  { href: "/account/wishlist", label: "Wishlist", icon: "heart" },
] as const;

/** Set just before signing out on purpose, so the guard below doesn't bounce to the sign-in page. */
let leaving = false;
export function leaveAccount() {
  leaving = true;
}

/** Sidebar and sign-in guard for every /account page. Accounts live in this browser, so the guard runs here. */
export function AccountShell({ children }: { children: ReactNode }) {
  const { ready, user, signOut, notify, orders, wishlist } = useStore();
  const path = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (user) leaving = false;
  }, [user]);

  useEffect(() => {
    if (ready && !user && !leaving) router.replace(`/login?next=${encodeURIComponent(path)}`);
  }, [ready, user, path, router]);

  if (!ready || !user)
    return (
      <div className={`page ${styles.wrap}`}>
        <div className="skeleton" style={{ minHeight: 420 }} />
        <div className="skeleton" style={{ minHeight: 420 }} />
      </div>
    );

  const initials = user.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const counts: Record<string, number> = { "/account/orders": orders.length, "/account/wishlist": wishlist.length };

  return (
    <div className={`page ${styles.wrap}`}>
      <aside className={styles.side}>
        <div className={styles.who}>
          <span className={styles.avatar} aria-hidden="true">
            {initials}
          </span>
          <p>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </p>
        </div>
        <nav aria-label="Account">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                  <Icon name={n.icon} size={19} />
                  {n.label}
                  {!!counts[n.href] && <em>{counts[n.href]}</em>}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  leaveAccount();
                  signOut();
                  notify("You’ve been signed out.");
                  router.push("/");
                }}
              >
                <Icon name="logout" size={19} />
                Sign out
              </button>
            </li>
          </ul>
        </nav>
      </aside>
      <div className={styles.main}>{children}</div>
    </div>
  );
}
