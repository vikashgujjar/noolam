import type { Metadata } from "next";
import Link from "next/link";
import { HelpPage } from "@/components/HelpPage";
import { FREE_SHIPPING_FROM, SHIPPING } from "@/lib/catalog";
import { rupees } from "@/lib/money";

export const metadata: Metadata = { title: "Shipping & returns" };

export default function Page() {
  return (
    <HelpPage path="/shipping-returns" eyebrow="Delivery" title={<>Shipping & <span className="grad">returns.</span></>} intro="How your silk reaches you, and what to do if it isn’t quite right." updated="14 December 2026" sample>
      <div className="prose">
        <h2>Delivery charges and times</h2>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Time</th>
              <th>Charge</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(SHIPPING).map((s) => (
              <tr key={s.label}>
                <td>{s.label}</td>
                <td>{s.days}</td>
                <td>{rupees(s.fee)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Standard delivery is free on orders over {rupees(FREE_SHIPPING_FROM)}. Times are counted from the day your order is packed, which is usually the next working day. We deliver across India; remote pin codes may take 2–3 days longer.</p>
        <h2>Packing</h2>
        <p>Each saree is folded in muslin, boxed and sealed. Every parcel is insured in transit and needs a signature on delivery. Please don’t accept a parcel if its seal is broken; refuse it and write to us.</p>
        <h2>Returns</h2>
        <ul>
          <li>You can return a saree within 7 days of delivery, unworn, unwashed and with its tags and fall attached as they arrived.</li>
          <li>Blouses can be returned if they haven’t been altered.</li>
          <li>Jewellery can’t be returned for hygiene reasons unless it arrives damaged.</li>
          <li>Sarees with custom work (fall, pico or blouse stitching ordered from us) can’t be returned.</li>
        </ul>
        <h2>How to return</h2>
        <ol>
          <li>
            <Link href="/contact">Write to us</Link> with your order number within 7 days of delivery.
          </li>
          <li>We’ll arrange a pickup from your address at no charge.</li>
          <li>Once the silk reaches us and passes a quality check, we refund you within 5–7 working days, or send the exchange.</li>
        </ol>
        <h2>Damaged or wrong pieces</h2>
        <p>If something arrives damaged or isn’t what you ordered, write to us within 48 hours with a photo of the piece and the box. We’ll replace it or refund you in full, including delivery.</p>
      </div>
    </HelpPage>
  );
}
