"use client";

import Link from "next/link";
import { useEffect } from "react";
import { EmptyState } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div role="alert" className="mx-auto max-w-shell px-4 py-24 sm:px-6">
      <EmptyState as="h1" title="We couldn’t load this page">
        <p>The studio’s database did not answer. Work you already saved is safe. Wait a moment, then reload the page.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={reset}>
            Reload this page
          </button>
          <Link href="/" className="btn-outline">
            Go to the home page
          </Link>
        </div>
      </EmptyState>
    </div>
  );
}
