import type { Metadata } from "next";
import Link from "next/link";
import UploadForm from "@/components/UploadForm";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Add a reference" };

export default function UploadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Add a reference"
        title={
          <>
            Bring your own <span className="text-sienna italic">sitters</span>
          </>
        }
        actions={<Link href="/sources" className="btn-outline">Find free images &amp; create your own →</Link>}
      >
        Add a photo you made, a generation you created, or an image you can republish under a free license. It gets every study tool: grids, paper frames, value filters, watercolor mixes, timed sessions and the journal. Uploads are visible to visitors of this shared atelier.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <UploadForm />
      </div>
    </>
  );
}
