import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { archiveLanding, listData, pageMeta } from "@/lib/seo";
import { ArchiveView } from "@/views/archive";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return pageMeta(archiveLanding(await searchParams));
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(ArchiveView, input, snapshot);
}

export default async function ArchivePage({ searchParams }: Props) {
  const query = await searchParams;
  return (
    <>
      <JsonLd data={listData(archiveLanding(query), ["Museum archive", "/archive"])} />
      {await studioPage(ArchiveView, { query }, render)}
    </>
  );
}
