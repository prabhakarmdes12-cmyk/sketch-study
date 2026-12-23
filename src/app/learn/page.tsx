import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { LearnView } from "@/views/learn";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMeta({
  title: "Learn to draw faces: guides & drills",
  description: "Twelve guides and nine timed drills for drawing portraits and figures: Loomis head proportions, turning the head, light and value, hands and watercolor skin.",
  path: "/learn",
});

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(LearnView, input, snapshot);
}

export default async function LearnPage() {
  return studioPage(LearnView, { query: {} }, render);
}
