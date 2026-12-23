import type { Metadata } from "next";
import { openStore } from "@/lib/store";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { ReferenceView } from "@/views/reference";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ref = await openStore().getRefBySlug((await params).slug);
  return { title: ref ? `${ref.title}: study` : "Reference" };
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(ReferenceView, input, snapshot);
}

export default async function ReferencePage({ params, searchParams }: Props) {
  return studioPage(ReferenceView, { slug: (await params).slug, query: await searchParams }, render);
}
