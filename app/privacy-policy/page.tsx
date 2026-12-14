import type { Metadata } from "next";
import Link from "next/link";
import { HelpPage } from "@/components/HelpPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <HelpPage path="/privacy-policy" eyebrow="Legal" title={<>Privacy <span className="grad">policy.</span></>} updated="14 December 2026" sample>
      <div className="prose">
        <h2>How this demo works</h2>
        <p>In this demo, your account, addresses, bag, wishlist and orders are kept only in your own browser’s storage. Nothing is sent to a server, and clearing your browser data removes it. The rest of this page describes how a live store would handle your data.</p>
        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Account details:</b> your name, email and mobile number.
          </li>
          <li>
            <b>Order details:</b> delivery addresses, what you bought and how you paid. Card details are handled by our payment provider and never stored by us.
          </li>
          <li>
            <b>Site usage:</b> pages visited and items viewed, to keep your bag and improve the site.
          </li>
        </ul>
        <h2>Why we use it</h2>
        <ul>
          <li>To deliver your order and keep you updated about it.</li>
          <li>To handle returns, refunds and questions.</li>
          <li>To send newsletters, only if you’ve asked for them. Every email has an unsubscribe link.</li>
          <li>To meet our legal and tax obligations.</li>
        </ul>
        <h2>Who we share it with</h2>
        <p>Only the courier, payment provider and IT services we need to run the store, and only what they need. We never sell your data.</p>
        <h2>How long we keep it</h2>
        <p>Order records are kept for 8 years for tax purposes. Account details are kept until you ask us to delete your account.</p>
        <h2>Your rights</h2>
        <p>Under the Digital Personal Data Protection Act, 2023 you can ask to see, correct or delete your data, and withdraw consent at any time. <Link href="/contact">Write to us</Link> and we’ll reply within 30 days.</p>
        <h2>Cookies</h2>
        <p>We use only the storage needed to run the site, such as remembering your bag. We don’t use advertising cookies.</p>
      </div>
    </HelpPage>
  );
}
