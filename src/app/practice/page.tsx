import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { PracticeView } from "@/views/practice";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Timed practice" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(PracticeView, input, snapshot);
}

export default async function PracticePage({ searchParams }: Props) {
  return studioPage(PracticeView, { query: await searchParams }, render, true);
}
