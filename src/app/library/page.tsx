import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { libraryLanding, listData, pageMeta } from "@/lib/seo";
import { LibraryView } from "@/views/library";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return pageMeta(libraryLanding(await searchParams));
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(LibraryView, input, snapshot);
}

export default async function LibraryPage({ searchParams }: Props) {
  const query = await searchParams;
  // "Favorites only" is empty until the saved favorites are in.
  return (
    <>
      <JsonLd data={listData(libraryLanding(query), ["Library", "/library"])} />
      {await studioPage(LibraryView, { query }, render, query.favorites === "1")}
    </>
  );
}
