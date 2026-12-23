import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { JournalView } from "@/views/journal";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Study journal",
  description: "Your saved drawings, practice time and progress.",
  path: "/journal",
  index: false,
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(JournalView, input, snapshot);
}

export default async function JournalPage({ searchParams }: Props) {
  return studioPage(JournalView, { query: await searchParams }, render, true);
}
