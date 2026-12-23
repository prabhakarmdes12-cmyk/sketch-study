import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { LibraryView } from "@/views/library";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reference library" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(LibraryView, input, snapshot);
}

export default async function LibraryPage({ searchParams }: Props) {
  const query = await searchParams;
  // "Favorites only" is empty until the saved favorites are in.
  return studioPage(LibraryView, { query }, render, query.favorites === "1");
}
