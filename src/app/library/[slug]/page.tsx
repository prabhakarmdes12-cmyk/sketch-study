import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { openStore } from "@/lib/store";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { referenceData, referenceMeta } from "@/lib/seo";
import { ReferenceView } from "@/views/reference";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ref = await openStore().getRefBySlug((await params).slug);
  // A picture saved only in someone's browser is private, and so are uploads.
  return ref ? referenceMeta(ref) : { title: "Reference", robots: { index: false } };
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(ReferenceView, input, snapshot);
}

export default async function ReferencePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const ref = await openStore().getRefBySlug(slug);
  return (
    <>
      {ref && <JsonLd data={referenceData(ref)} />}
      {await studioPage(ReferenceView, { slug, query: await searchParams }, render)}
    </>
  );
}
