import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/components/Finders";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Search" };

export default function Page() {
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Search" }]} eyebrow="Find your silk" title={<>Search the <span className="grad">loom.</span></>} />
      <Suspense fallback={<div className="skeleton" style={{ minHeight: 300 }} />}>
        <SearchView />
      </Suspense>
    </div>
  );
}
