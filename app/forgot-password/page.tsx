import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
import { AuthLayout } from "@/components/AuthLayout";

export const metadata: Metadata = { title: "Reset your password" };

export default function Page() {
  return (
    <AuthLayout
      eyebrow="Account help"
      title={
        <>
          Forgot your <span className="grad">password?</span>
        </>
      }
      intro="Enter the email you signed up with and we’ll send you a link to set a new one."
      img="/images/bridal1.webp"
      footer={
        <p>
          Remembered it?{" "}
            <Link href="/login" className="link">
              Back to sign in
            </Link>
        </p>
      }
    >
      {/* The form reads ?next= from the URL, so it renders in the browser. */}
      <Suspense fallback={<div className="skeleton" style={{ minHeight: 380 }} />}>
        <AuthForm mode="forgot" />
      </Suspense>
    </AuthLayout>
  );
}
