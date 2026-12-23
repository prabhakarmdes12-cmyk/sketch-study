import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { Diagram } from "@/components/diagrams";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui";
import { GUIDES, getGuide } from "@/lib/guides";
import { lessonData, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  return g ? pageMeta({ title: g.title, description: g.summary, path: `/learn/${slug}`, type: "article" }) : { title: "Guide" };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const i = GUIDES.findIndex((x) => x.slug === slug);
  const prev = i > 0 ? GUIDES[i - 1] : undefined;
  const next = i < GUIDES.length - 1 ? GUIDES[i + 1] : undefined;

  return (
    <article>
      <JsonLd data={lessonData(g, `/learn/${slug}`, "Guide")} />
      <PageHeader eyebrow={`${g.topic} · ${g.minutes} min read`} title={g.title}>
        {g.summary}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 text-sm">
            <Link href="/learn" className="mb-3 inline-flex items-center gap-1 text-muted hover:text-brand-ink">
              <ArrowLeft className="h-3.5 w-3.5" /> All guides
            </Link>
            <p className="label">On this page</p>
            {g.sections.map((s, idx) => (
              <a key={s.heading} href={`#s-${idx}`} className="block rounded-lg px-2 py-1 text-muted hover:bg-fg/5 hover:text-fg">
                {s.heading}
              </a>
            ))}
          </nav>
        </aside>
        <div className="prose-guide max-w-3xl">
          {g.sections.map((s, idx) => (
            <section key={s.heading} id={`s-${idx}`} className="mb-8 scroll-mt-24 border-b border-fg/10 pb-8 last:border-0">
              <h2 className="font-display text-2xl text-fg">{s.heading}</h2>
              {s.body?.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-3 space-y-2">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex gap-2.5 text-muted">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.diagram && <Diagram k={s.diagram} />}
              {s.tip && (
                <div className="mt-4 flex gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm text-fg">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                  <div>{s.tip}</div>
                </div>
              )}
            </section>
          ))}

          <section className="card relative overflow-hidden p-6">
            <div className="wash -top-12 -right-12 h-40 w-40 bg-brand/40" />
            <p className="eyebrow">Put it into practice</p>
            <div className="relative mt-3 flex flex-wrap gap-2">
              {g.practice.map((p) => (
                <Link key={p.href} href={p.href} className="btn-outline">
                  {p.label} →
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            {prev ? (
              <Link href={`/learn/${prev.slug}`} className="card flex items-center gap-2 p-4 hover:text-brand-ink">
                <ArrowLeft className="h-4 w-4 shrink-0" /> {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/learn/${next.slug}`} className="card flex items-center justify-end gap-2 p-4 text-end hover:text-brand-ink">
                {next.title} <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
