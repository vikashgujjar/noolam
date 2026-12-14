import type { Metadata } from "next";
import { OrderList } from "@/components/AccountPages";

export const metadata: Metadata = { title: "Orders" };

export default function Page() {
  return <OrderList />;
}
