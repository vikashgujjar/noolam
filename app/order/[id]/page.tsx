import type { Metadata } from "next";
import { OrderView } from "@/components/OrderView";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

export default async function OrderPage({ params }: PageProps<"/order/[id]">) {
  const { id } = await params;
  return (
    <div className="page page-narrow">
      <OrderView id={decodeURIComponent(id)} />
    </div>
  );
}
