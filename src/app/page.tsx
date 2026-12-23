import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { SITE_DESCRIPTION, SITE_NAME, pageMeta, siteData } from "@/lib/seo";
import { HomeView } from "@/views/home";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";
const title = `Face & Figure Drawing References · ${SITE_NAME}`;
export const metadata: Metadata = { ...pageMeta({ title, description: SITE_DESCRIPTION, path: "/" }), title: { absolute: title } };

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(HomeView, input, snapshot);
}

export default async function Home() {
  return (
    <>
      <JsonLd data={siteData()} />
      {await studioPage(HomeView, { query: {} }, render)}
    </>
  );
}
