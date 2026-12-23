import type { Metadata } from "next";
import CandidateCatalog from "@/components/CandidateCatalog";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Candidate source discovery",
  description: "Rights-review candidate portrait, figure and hand references, plus 3D head models with confirmed licenses. No images are imported automatically.",
};

export default function CandidatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Source-link discovery catalog"
        title={<>Candidate references, <span className="text-brand-ink">before import</span></>}
      >
        Review each source page, actual image, dimensions and license before adding anything to the shared library. Candidate angle and lighting labels are only starting points.
      </PageHeader>
      <div className="mx-auto max-w-shell px-4 py-10 sm:px-6">
        <CandidateCatalog />
      </div>
    </>
  );
}
