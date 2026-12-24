import type { Metadata } from "next";
import { HINDI_SLUGS } from "@/lib/hi";
import { guideMeta, GuideView } from "@/views/guide";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return HINDI_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMeta((await params).slug, "hi");
}

export default async function HindiGuidePage({ params }: Props) {
  return <GuideView slug={(await params).slug} lang="hi" />;
}
