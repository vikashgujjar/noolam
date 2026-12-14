import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
import { AuthLayout } from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Sign in" };

export default function Page() {
  return (
    <AuthLayout
      eyebrow="Welcome back"
      title={
        <>
          Sign <span className="grad">in.</span>
        </>
      }
      intro="Track your orders, keep your wishlist and check out faster."
      img="/images/bridal3.webp"
      footer={
        <p>
          New to NOOLAM?{" "}
            <Link href="/register" className="link">
              Create an account
            </Link>
        </p>
      }
    >
      {/* The form reads ?next= from the URL, so it renders in the browser. */}
      <Suspense fallback={<div className="skeleton" style={{ minHeight: 380 }} />}>
        <AuthForm mode="login" />
      </Suspense>
    </AuthLayout>
  );
}
