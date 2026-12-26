import type { Metadata } from "next";
import { openStore } from "@/lib/store";
import { referenceMeta } from "@/lib/seo";
import { ReferenceView } from "@/views/reference";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

/**
 * The study page with its toolbar in Hindi. The rest of the page is still English, so this address is
 * kept out of search engines and out of the language switch until the whole page is translated.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ref = await openStore().getRefBySlug((await params).slug);
  return ref ? { ...referenceMeta(ref), robots: { index: false, follow: true } } : { title: "संदर्भ", robots: { index: false } };
}

async function render(input: ViewInput, snapshot: Parameters<typeof renderSaved>[2]) {
  "use server";
  return renderSaved(ReferenceView, input, snapshot);
}

export default async function HindiReferencePage({ params, searchParams }: Props) {
  const { slug } = await params;
  return studioPage(ReferenceView, { slug, query: await searchParams, lang: "hi" }, render);
}
