import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { LibraryView } from "@/views/library";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

/**
 * The library in Hindi. The collection descriptions and the cards are still English, so this address is
 * kept out of search engines and out of the language switch until the whole page is translated.
 */
export const metadata: Metadata = { title: "संदर्भ लाइब्रेरी", robots: { index: false, follow: true } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(LibraryView, input, snapshot);
}

export default async function HindiLibraryPage({ searchParams }: Props) {
  const query = await searchParams;
  return studioPage(LibraryView, { query, lang: "hi" }, render, query.favorites === "1");
}
