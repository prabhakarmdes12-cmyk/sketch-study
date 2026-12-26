import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { JournalView } from "@/views/journal";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
/** The journal is private to the visitor, so it is never indexed, in either language. */
export const metadata: Metadata = { title: "अभ्यास जर्नल", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(JournalView, input, snapshot);
}

export default async function HindiJournalPage({ searchParams }: Props) {
  return studioPage(JournalView, { query: await searchParams, lang: "hi" }, render, true);
}
