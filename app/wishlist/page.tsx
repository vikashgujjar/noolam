import type { Metadata } from "next";
import { WishlistAccountLink, WishlistView } from "@/components/Finders";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function Page() {
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Wishlist" }]} eyebrow="Saved for later" title={<>Your <span className="grad">wishlist.</span></>} intro="The silks you’ve set aside. Move them to your bag when you’re ready." />
      <WishlistAccountLink />
      <WishlistView />
    </div>
  );
}
