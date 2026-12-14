import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { HelpPage } from "@/components/HelpPage";
import { FREE_SHIPPING_FROM } from "@/lib/catalog";
import { rupees } from "@/lib/money";

export const metadata: Metadata = { title: "FAQ", description: "Answers about Kanjivaram silk, sizing, delivery, returns and payments at NOOLAM." };

const FAQ: { group: string; items: [string, ReactNode][] }[] = [
  {
    group: "The silk",
    items: [
      ["Are your sarees pure Kanjivaram silk?", "Every saree in the Silk Sarees and Bridal collections is woven in mulberry silk on handlooms in and around Kanchipuram. Each product page lists the fabric, so you always know what you’re buying."],
      ["Is the zari real?", "Our zari is silver thread electroplated in gold, the traditional way. It is tested for purity before weaving and will age to a soft antique glow, not tarnish green."],
      ["Will the colour look the same as on screen?", "We photograph every saree in daylight, but screens differ. Shot silks in particular change colour with the light, which is part of their charm. If you need to be sure, write to us and we’ll send a video in natural light."],
      ["Do the sarees come with a blouse piece?", "Most do. The product page says so under Details. Ready-made blouses are also in the Blouses collection, in sizes 32 to 44."],
    ],
  },
  {
    group: "Orders and delivery",
    items: [
      ["How long does delivery take?", <>Standard delivery takes 4–7 working days and Express 2–3 working days across India. Delivery is free on orders over {rupees(FREE_SHIPPING_FROM)}. See <Link href="/shipping-returns">shipping and returns</Link>.</>],
      ["Can I track my order?", <>Yes. Use your order number on the <Link href="/track-order">track order</Link> page, or find it under Orders in your account.</>],
      ["Do you ship outside India?", "Not yet. We’re working on it. Write to us and we’ll tell you when international shipping opens."],
      ["Can I change my order after placing it?", "Write to us within 12 hours and we’ll do our best. Once a silk has been packed it can’t be changed, but you can still return it."],
    ],
  },
  {
    group: "Returns and exchanges",
    items: [
      ["What is your return policy?", <>You can return unworn sarees with their tags within 7 days of delivery for a refund or exchange. Blouses that have been altered, and jewellery for hygiene reasons, can’t be returned. The full rules are on the <Link href="/shipping-returns">shipping and returns</Link> page.</>],
      ["How soon will I get my refund?", "Within 5–7 working days of the silk reaching us and passing a quality check, to the way you paid. Cash on delivery orders are refunded by bank transfer."],
    ],
  },
  {
    group: "Payments and account",
    items: [
      ["Which payment methods do you accept?", "UPI, debit and credit cards, net banking, and cash on delivery on orders up to ₹50,000. This demo store does not take any payment."],
      ["Do I need an account to order?", "No. You can check out as a guest. An account saves your addresses and keeps all your orders in one place."],
      ["Do you have a discount for first orders?", <>Yes, use <b>WELCOME10</b> at checkout for 10% off your first order.</>],
    ],
  },
  {
    group: "Fitting and care",
    items: [
      ["How do I choose a blouse size?", <>Measure your bust at the fullest point and pick the closest size in our <Link href="/size-guide">size guide</Link>. If you’re between sizes, choose the larger one: blouses have margins for alteration.</>],
      ["How should I clean a silk saree?", <>Dry clean only, and air it every few months. The <Link href="/care-guide">care guide</Link> explains how to fold and store it so it lasts for generations.</>],
    ],
  },
];

export default function Page() {
  return (
    <HelpPage path="/faq" eyebrow="Questions" title={<>Frequently <span className="grad">asked.</span></>} intro="Everything you might want to know before choosing your silk.">
      {FAQ.map((g) => (
        <section key={g.group} className="faq-group">
          <h2>{g.group}</h2>
          {g.items.map(([q, a], i) => (
            <details key={q} open={g === FAQ[0] && i === 0}>
              <summary>{q}</summary>
              <div>{a}</div>
            </details>
          ))}
        </section>
      ))}
    </HelpPage>
  );
}
