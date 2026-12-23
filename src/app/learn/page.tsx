import Link from "next/link";
import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { MiniLoomis } from "@/components/diagrams";
import { PageHeader } from "@/components/ui";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = { title: "Study guides" };

const TOPIC_TINT: Record<string, string> = {
  Face: "bg-sienna",
  Figure: "bg-ultramarine",
  "Light & value": "bg-ink",
  Pencil: "bg-graphite",
  Watercolor: "bg-rose",
  Details: "bg-ochre",
};

export default function LearnPage() {
  const topics = Array.from(new Set(GUIDES.map((g) => g.topic)));
  return (
    <>
      <PageHeader
        eyebrow="Study guides"
        title={
          <>
            Learn to <span className="text-sienna italic">see</span>, then draw
          </>
        }
      >
        Short, practical guides to proportion, light, graphite and watercolor, each linked to references you can practice on straight away.
      </PageHeader>
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        <Link href="/learn/head-proportions" className="card group grid items-center gap-6 overflow-hidden p-6 md:grid-cols-[1fr_320px]">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="mt-2 font-display text-3xl group-hover:text-sienna-dark">Head Proportions: The Loomis Canon</h2>
            <p className="mt-2 max-w-xl text-graphite">
              Eyes on the halfway line, the face in thirds, five eyes across. Learn the measurements, then check them live with the Loomis overlay on any front-view reference.
            </p>
            <p className="mt-4 text-sm font-semibold text-sienna">Read the guide →</p>
          </div>
          <MiniLoomis className="mx-auto w-full max-w-[300px]" />
        </Link>
        {topics.map((t) => (
          <section key={t}>
            <h2 className="font-display text-2xl">{t}</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDES.filter((g) => g.topic === t).map((g) => (
                <Link key={g.slug} href={`/learn/${g.slug}`} className="card group relative overflow-hidden p-5 transition hover:-translate-y-0.5">
                  <span className={`absolute inset-x-0 top-0 h-1 ${TOPIC_TINT[t] ?? "bg-sienna"}`} />
                  <div className="flex items-center justify-between text-xs text-graphite">
                    <span className="chip">{t}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {g.minutes} min
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl group-hover:text-sienna-dark">{g.title}</h3>
                  <p className="mt-2 text-sm text-graphite">{g.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-sienna">Read guide →</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
