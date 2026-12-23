import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { PracticeView } from "@/views/practice";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Timed figure & face drawing practice",
  description: "Draw faces, figures and hands against the clock. Set your own times or follow a class from 30-second gestures to a long study, with head guides and value tools.",
  path: "/practice",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(PracticeView, input, snapshot);
}

export default async function PracticePage({ searchParams }: Props) {
  return studioPage(PracticeView, { query: await searchParams }, render, true);
}
