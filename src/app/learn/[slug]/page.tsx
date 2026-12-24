import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { Diagram } from "@/components/diagrams";
import { JsonLd } from "@/components/JsonLd";
import { CopyText } from "@/components/CopyText";
import { PlanChecklist } from "@/components/PlanChecklist";
import { PriceCalculator } from "@/components/PriceCalculator";
import { PageHeader } from "@/components/ui";
import { LESSON_GUIDES } from "@/lib/artist-lessons";
import { BUSINESS_GUIDES, BUSINESS_PATH } from "@/lib/business-guides";
import { DRAWING_GUIDES, GUIDES, getGuide } from "@/lib/guides";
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
  const lesson = g.topic === "Artist lessons";
  const business = lesson || g.topic === "Art business";
  const series = lesson ? LESSON_GUIDES : business ? BUSINESS_GUIDES : DRAWING_GUIDES;
  const i = series.findIndex((x) => x.slug === slug);
  const prev = series[i - 1];
  const next = series[i + 1];

  return (
    <article>
      <JsonLd data={lessonData(g, `/learn/${slug}`, "Guide")} />
      <PageHeader eyebrow={`${business ? `${lesson ? "Lessons from artists · Lesson" : "Earn from your art · Chapter"} ${i + 1} of ${series.length}` : g.topic} · ${g.minutes} min read`} title={g.title}>
        {g.summary}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 text-sm">
            <Link href={business ? BUSINESS_PATH : "/learn"} className="mb-3 inline-flex items-center gap-1 text-muted hover:text-brand-ink">
              <ArrowLeft className="h-3.5 w-3.5" /> {business ? "Earn from your art" : "All guides"}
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
          {g.short && (
            <section className="mb-8 rounded-xl bg-surface-2 p-5" aria-labelledby="in-short">
              <h2 id="in-short" className="eyebrow">
                In short
              </h2>
              <ul className="mt-3 space-y-2 font-medium text-fg">
                {g.short.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {g.sections.map((s, idx) => (
            <section key={s.heading} id={`s-${idx}`} className="mb-8 scroll-mt-24 border-b border-fg/10 pb-8 last:border-0">
              <h2 className="font-display text-2xl text-fg">{s.heading}</h2>
              {s.artist && (
                <figure className="card mt-4 p-5">
                  <figcaption>
                    <span className="block font-semibold text-fg">{s.artist.name}</span>
                    <span className="block text-sm text-muted">{s.artist.who}</span>
                  </figcaption>
                  <p className="mt-3 text-muted">{s.artist.did}</p>
                  <p className="mt-3 border-l-4 border-brand pl-3 font-medium text-fg">{s.artist.learn}</p>
                  <a href={s.artist.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-brand-ink underline">
                    Read the story: {s.artist.source}
                  </a>
                </figure>
              )}
              {s.body?.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.artist && s.steps && <h3 className="mt-5 text-sm font-semibold text-fg">Do this</h3>}
              {s.steps && (
                <ol className="mt-3 space-y-2.5">
                  {s.steps.map((step, j) => (
                    <li key={j} className="flex gap-3 text-muted">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-bold text-brand-ink">{j + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}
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
              {s.table && (
                <div className="mt-4 overflow-x-auto rounded-xl border border-fg/10" tabIndex={0} role="region" aria-label={s.heading}>
                  <table className="w-full min-w-md text-left text-sm">
                    <thead className="bg-surface-2 text-fg">
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row.join()} className="border-t border-fg/10 align-top">
                          {row.map((cell, j) => (
                            <td key={j} className={`px-4 py-2.5 leading-relaxed ${j ? "text-muted" : "font-medium text-fg"}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.scripts?.map((x) => <CopyText key={x.label} {...x} />)}
              {s.tool === "price" && <PriceCalculator />}
              {(s.tool === "plan" || s.tool === "week") && <PlanChecklist which={s.tool} />}
              {s.diagram && <Diagram k={s.diagram} />}
              {s.tip && (
                <div className="mt-4 flex gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm text-fg">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                  <div>{s.tip}</div>
                </div>
              )}
            </section>
          ))}

          {g.sources && (
            <section className="mb-8 text-sm">
              <h2 className="label">Sources, checked December 2026</h2>
              <ul className="mt-2 space-y-1">
                {g.sources.map((x) => (
                  <li key={x.href}>
                    <a href={x.href} target="_blank" rel="noreferrer" className="text-brand-ink underline">
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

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
