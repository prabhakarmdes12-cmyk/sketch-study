import type { Metadata } from "next";
import { getDrill } from "@/lib/drills";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { DrillView } from "@/views/drill";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDrill((await params).id)?.title ?? "Drill" };
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(DrillView, input, snapshot);
}

export default async function DrillPage({ params }: Props) {
  return studioPage(DrillView, { slug: (await params).id, query: {} }, render);
}
