import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
import { AuthLayout } from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Create an account" };

export default function Page() {
  return (
    <AuthLayout
      eyebrow="Join NOOLAM"
      title={
        <>
          Create your <span className="grad">account.</span>
        </>
      }
      intro="Save addresses, follow every order from loom to doorstep, and keep a wishlist for the big day."
      img="/images/bridal6.webp"
      footer={
        <p>
          Already have an account?{" "}
            <Link href="/login" className="link">
              Sign in
            </Link>
        </p>
      }
    >
      {/* The form reads ?next= from the URL, so it renders in the browser. */}
      <Suspense fallback={<div className="skeleton" style={{ minHeight: 380 }} />}>
        <AuthForm mode="register" />
      </Suspense>
    </AuthLayout>
  );
}
