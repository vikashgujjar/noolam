import type { Metadata } from "next";
import { CheckoutView } from "@/components/CheckoutView";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="page">
      <PageHead
        crumbs={[{ label: "Bag", href: "/cart" }, { label: "Checkout" }]}
        eyebrow="Almost yours"
        title={
          <>
            Secure <span className="grad">checkout.</span>
          </>
        }
      />
      <CheckoutView />
    </div>
  );
}
