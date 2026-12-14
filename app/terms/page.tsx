import type { Metadata } from "next";
import Link from "next/link";
import { HelpPage } from "@/components/HelpPage";

export const metadata: Metadata = { title: "Terms & conditions" };

export default function Page() {
  return (
    <HelpPage path="/terms" eyebrow="Legal" title={<>Terms & <span className="grad">conditions.</span></>} updated="14 December 2026" sample>
      <div className="prose">
        <h2>1. About these terms</h2>
        <p>These terms apply when you use the NOOLAM website or buy from it. By placing an order you agree to them. Please read them together with our <Link href="/privacy-policy">privacy policy</Link> and <Link href="/shipping-returns">shipping and returns</Link> page.</p>
        <h2>2. Products</h2>
        <p>Our sarees are handwoven, so small irregularities in the weave and slight colour differences from the photographs are natural and not defects. Measurements are approximate.</p>
        <h2>3. Prices and payment</h2>
        <ul>
          <li>Prices are in Indian rupees and include GST.</li>
          <li>Delivery charges are shown at checkout before you pay.</li>
          <li>If a price is shown wrongly because of an error, we’ll tell you before dispatch and you can cancel for a full refund.</li>
        </ul>
        <h2>4. Orders</h2>
        <p>Your order is an offer to buy. A contract is formed when we dispatch it. We may decline an order, for example if a piece is out of stock, and will refund anything you’ve paid.</p>
        <h2>5. Delivery, returns and refunds</h2>
        <p>
          These are covered on the <Link href="/shipping-returns">shipping and returns</Link> page, which forms part of these terms.
        </p>
        <h2>6. Discount codes</h2>
        <p>One code per order. Codes have no cash value and can’t be applied after an order is placed.</p>
        <h2>7. Your account</h2>
        <p>Keep your password private. You’re responsible for orders placed from your account.</p>
        <h2>8. Our content</h2>
        <p>The photographs, designs and text on this site belong to NOOLAM or its licensors and may not be copied for commercial use.</p>
        <h2>9. Liability</h2>
        <p>Nothing in these terms limits your rights as a consumer under Indian law, including the Consumer Protection Act, 2019.</p>
        <h2>10. Law and disputes</h2>
        <p>These terms are governed by the laws of India. Disputes fall under the courts of Tamil Nadu.</p>
        <h2>11. Contact</h2>
        <p>
          Questions about these terms? <Link href="/contact">Write to us</Link>.
        </p>
      </div>
    </HelpPage>
  );
}
