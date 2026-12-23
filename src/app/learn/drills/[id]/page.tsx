import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { getDrill } from "@/lib/drills";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { lessonData, pageMeta } from "@/lib/seo";
import { DrillView } from "@/views/drill";
import { renderSaved, studioPage } from "@/views/studio-page";
import type { ViewInput } from "@/views/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const drill = getDrill((await params).id);
  return drill ? pageMeta({ title: `${drill.title} drill`, description: `${drill.summary} A ${drill.minutes}-minute drawing drill. ${drill.why}`, path: `/learn/drills/${drill.id}` }) : { title: "Drill" };
}

async function render(input: ViewInput, snapshot: BrowserSnapshot) {
  "use server";
  return renderSaved(DrillView, input, snapshot);
}

export default async function DrillPage({ params }: Props) {
  const { id } = await params;
  const drill = getDrill(id);
  return (
    <>
      {drill && <JsonLd data={lessonData(drill, `/learn/drills/${id}`, "Drill")} />}
      {await studioPage(DrillView, { slug: id, query: {} }, render)}
    </>
  );
}
