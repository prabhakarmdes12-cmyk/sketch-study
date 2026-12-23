import type { BrowserSnapshot } from "@/lib/browser-data";
import { HomeView } from "@/views/home";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(HomeView, input, snapshot);
}

export default async function Home() {
  return studioPage(HomeView, { query: {} }, render);
}
