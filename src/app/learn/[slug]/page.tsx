import type { Metadata } from "next";
import { GUIDES } from "@/lib/guides";
import { guideMeta, GuideView } from "@/views/guide";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMeta((await params).slug, "en");
}

export default async function GuidePage({ params }: Props) {
  return <GuideView slug={(await params).slug} lang="en" />;
}
