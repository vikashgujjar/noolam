import type { Metadata } from "next";
import { TrackOrder } from "@/components/Finders";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Track your order" };

export default function Page() {
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Track order" }]} eyebrow="Order help" title={<>Track your <span className="grad">order.</span></>} intro="Enter your order number and the email you used at checkout." />
      <TrackOrder />
    </div>
  );
}
