import type { Metadata } from "next";
import { AccountShell } from "@/components/AccountShell";

export const metadata: Metadata = { title: { template: "%s · My account · NOOLAM", default: "My account" }, robots: { index: false } };

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return <AccountShell>{children}</AccountShell>;
}
