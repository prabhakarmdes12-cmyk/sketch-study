import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { ArchiveView } from "@/views/archive";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Museum archive",
  description: "Thousands of open access portraits and figures from the National Gallery of Art, the Met and Cleveland, sorted by head angle, framing, sitter and region. Draw any of them against the clock.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(ArchiveView, input, snapshot);
}

export default async function ArchivePage({ searchParams }: Props) {
  return studioPage(ArchiveView, { query: await searchParams }, render);
}
