import type { Metadata } from "next";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { LearnView } from "@/views/learn";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Learn: drills and guides" };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(LearnView, input, snapshot);
}

export default async function LearnPage() {
  return studioPage(LearnView, { query: {} }, render);
}
