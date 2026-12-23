import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import UploadForm from "@/components/UploadForm";
import { PageHeader } from "@/components/ui";
import { isShared } from "@/lib/store";

export const metadata: Metadata = pageMeta({
  title: "Add a reference",
  description: "Add your own photograph and study it with a grid, value filters, head guides and a timer.",
  path: "/upload",
  index: false,
});

export const dynamic = "force-dynamic";

export default function UploadPage() {
  const shared = isShared();
  return (
    <>
      <PageHeader
        eyebrow="Add a reference"
        title={
          <>
            Bring your own <span className="text-brand-ink">sitters</span>
          </>
        }
        actions={<Link href="/sources" className="btn-outline">Find free images &amp; create your own →</Link>}
      >
        {shared ? "Add a photo you made, a generation you created, or an image with a free license." : "Add your own photo, or a picture you saved to practise from. Crop it to the head and shoulders in one tap."} It gets every study tool: grids, paper frames, value filters, watercolor mixes, timed sessions and the journal. {shared ? "Every visitor can see what you add." : "What you add is saved in this browser, where only you can see it."}
      </PageHeader>
      <div className="mx-auto max-w-shell px-4 py-10 sm:px-6">
        <UploadForm shared={shared} />
      </div>
    </>
  );
}
