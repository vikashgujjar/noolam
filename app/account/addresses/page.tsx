import type { Metadata } from "next";
import { AddressBook } from "@/components/AccountPages";

export const metadata: Metadata = { title: "Addresses" };

export default function Page() {
  return <AddressBook />;
}
