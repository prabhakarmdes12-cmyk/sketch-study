import Link from "next/link";
import type { Metadata } from "next";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-shell px-4 py-24 sm:px-6">
      <EmptyState as="h1" title="We couldn’t find that page">
        <p>The link may be old, or the reference may have been deleted. Your journal and studies are not affected.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/library" className="btn-primary">
            Browse the library
          </Link>
          <Link href="/" className="btn-outline">
            Go to the home page
          </Link>
        </div>
      </EmptyState>
    </div>
  );
}
