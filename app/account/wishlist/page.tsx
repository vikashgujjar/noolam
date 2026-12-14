import type { Metadata } from "next";
import { WishlistView } from "@/components/Finders";
import styles from "@/components/Account.module.css";

export const metadata: Metadata = { title: "Wishlist" };

export default function Page() {
  return (
    <>
      <header className={styles.hello}>
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="title">
            Your <span className="grad">wishlist.</span>
          </h1>
        </div>
        <p className="muted">The silks you’ve set aside. Move them to your bag when you’re ready.</p>
      </header>
      <WishlistView />
    </>
  );
}
