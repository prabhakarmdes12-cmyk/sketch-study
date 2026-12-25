import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { PracticeView } from "@/views/practice";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

/**
 * The practice set-up and timer in Hindi. Only the labels are translated so far, so this address is
 * kept out of search engines and out of the language switch until the rest of the page is done.
 */
export const metadata: Metadata = { title: "अभ्यास", robots: { index: false, follow: true } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(PracticeView, input, snapshot);
}

export default async function HindiPracticePage({ searchParams }: Props) {
  return studioPage(PracticeView, { query: await searchParams, lang: "hi" }, render, true);
}
