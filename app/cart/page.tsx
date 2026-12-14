import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <div className="page">
      <PageHead
        crumbs={[{ label: "Bag" }]}
        eyebrow="Ready when you are"
        title={
          <>
            Your <span className="grad">bag.</span>
          </>
        }
      />
      <CartView />
    </div>
  );
}
