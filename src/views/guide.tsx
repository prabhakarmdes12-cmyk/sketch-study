import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { Diagram } from "@/components/diagrams";
import { JsonLd } from "@/components/JsonLd";
import { CopyText } from "@/components/CopyText";
import { Listen } from "@/components/Listen";
import { OtherLanguage } from "@/components/OtherLanguage";
import { PlanChecklist } from "@/components/PlanChecklist";
import { PriceCalculator } from "@/components/PriceCalculator";
import { PageHeader } from "@/components/ui";
import { SafeImage } from "@/components/SafeImage";
import { bookById, bookSrc, coverSrc } from "@/lib/book-shelf";
import { seedRows } from "@/lib/seed-data";
import { LESSON_GUIDES } from "@/lib/artist-lessons";
import { BUSINESS_GUIDES, BUSINESS_PATH } from "@/lib/business-guides";
import { DRAWING_GUIDES } from "@/lib/guides";
import { guideIn, localPath } from "@/lib/hi";
import { WORDS, type Lang } from "@/lib/i18n";
import { lessonData, pageMeta } from "@/lib/seo";

export function guideMeta(slug: string, lang: Lang): Metadata {
  const g = guideIn(slug, lang);
  return g ? pageMeta({ title: g.title, description: g.summary, path: `/learn/${slug}`, type: "article", lang }) : { title: "Guide" };
}

export function GuideView({ slug, lang }: { slug: string; lang: Lang }) {
  const g = guideIn(slug, lang);
  if (!g) notFound();
  const t = WORDS[lang].guide;
  const lesson = g.topic === "Artist lessons";
  const business = lesson || g.topic === "Art business";
  const series = lesson ? LESSON_GUIDES : business ? BUSINESS_GUIDES : DRAWING_GUIDES;
  const i = series.findIndex((x) => x.slug === slug);
  const prev = i > 0 && guideIn(series[i - 1].slug, lang);
  const next = i < series.length - 1 && guideIn(series[i + 1].slug, lang);
  const path = localPath(`/learn/${slug}`, lang);
  const rows = g.examples?.length ? seedRows() : [];
  const eyebrow = !business ? `${g.topic} · ${g.minutes} min read` : (lesson ? t.lessonOf : t.chapterOf)(i + 1, series.length, g.minutes);

  return (
    <article>
      <JsonLd data={lessonData(g, path, "Guide", lang)} />
      <PageHeader eyebrow={eyebrow} title={g.title}>
        {g.summary}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1 text-sm">
            <Link href={business ? localPath(BUSINESS_PATH, lang) : "/learn"} className="mb-3 inline-flex items-center gap-1 text-muted hover:text-brand-ink">
              <ArrowLeft className="h-3.5 w-3.5" /> {business ? t.earn : t.all}
            </Link>
            <p className="label">{t.onPage}</p>
            {g.sections.map((s, idx) => (
              <a key={s.heading} href={`#s-${idx}`} className="block rounded-lg px-2 py-1 text-muted hover:bg-fg/5 hover:text-fg">
                {s.heading}
              </a>
            ))}
          </nav>
        </aside>
        <div className="max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Listen target="read-aloud" lang={lang} />
            <OtherLanguage path={`/learn/${slug}`} lang={lang} />
          </div>
          <div id="read-aloud" className="prose-guide">
          {g.short && (
            <section className="mb-8 rounded-xl bg-surface-2 p-5" aria-labelledby="in-short">
              <h2 id="in-short" className="eyebrow">
                {t.inShort}
              </h2>
              <ul className="mt-3 space-y-2 font-medium text-fg">
                {g.short.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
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
                  <p className="mt-3 border-s-4 border-brand ps-3 font-medium text-fg">{s.artist.learn}</p>
                  <a href={s.artist.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-brand-ink underline">
                    {t.readStory} {s.artist.source}
                  </a>
                </figure>
              )}
              {s.body?.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.artist && s.steps && <h3 className="mt-5 text-sm font-semibold text-fg">{t.doThis}</h3>}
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
                  <table className="w-full min-w-md text-start text-sm">
                    <thead className="bg-surface-2 text-fg">
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-2.5 text-start font-semibold">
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
              {s.scripts?.map((x) => <CopyText key={x.label} {...x} lang={lang} />)}
              {s.tool === "price" && <PriceCalculator lang={lang} />}
              {(s.tool === "plan" || s.tool === "week") && <PlanChecklist which={s.tool} lang={lang} />}
              {s.diagram && <Diagram k={s.diagram} />}
              {s.tip && (
                <div className="mt-4 flex gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm text-fg">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                  <div>{s.tip}</div>
                </div>
              )}
            </section>
          ))}

          {(g.plates?.length || g.examples?.length) && (
            <section data-silent className="mb-8">
              {g.plates?.length ? (
                <>
                  <h2 className="label">{t.plates}</h2>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {g.plates.map((p) => (
                      <figure key={p.src} className="card p-3">
                        <SafeImage
                          src={p.src}
                          alt={p.caption}
                          width={p.width}
                          height={p.height}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="h-auto w-full rounded-sm"
                        />
                        <figcaption className="mt-2 text-xs leading-relaxed text-muted">{p.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </>
              ) : null}
              {g.examples?.length ? (
                <>
                  <h2 className={`label${g.plates?.length ? " mt-6" : ""}`}>{t.seeIt}</h2>
                  <ul className="mt-2 flex flex-wrap gap-3">
                    {g.examples
                      .map((slug) => rows.find((r) => r.slug === slug))
                      .filter((r): r is NonNullable<typeof r> => r !== undefined)
                      .map((r) => (
                        <li key={r.slug}>
                          <Link href={`/library/${r.slug}`} className="card group block w-40 p-2 transition hover:-translate-y-0.5">
                            <SafeImage
                              src={r.src}
                              alt={r.title}
                              width={160}
                              height={200}
                              sizes="160px"
                              className="aspect-[4/5] w-full rounded-sm object-cover"
                            />
                            <span className="mt-1.5 line-clamp-2 block text-xs text-muted group-hover:text-brand-ink">{r.title}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </>
              ) : null}
            </section>
          )}
          {g.reading && g.reading.length > 0 && (
            <section data-silent className="mb-8">
              <h2 className="label">{t.read}</h2>
              <ul className="mt-2 grid gap-3 sm:grid-cols-2">
                {g.reading.map((r) => {
                  const b = bookById(r.id);
                  if (!b) return null;
                  return (
                    <li key={r.id}>
                      <a
                        href={bookSrc(b)}
                        target="_blank"
                        rel="noreferrer"
                        className="card group flex h-full gap-3 p-4 transition hover:-translate-y-0.5"
                      >
                        <SafeImage
                          src={coverSrc(b)}
                          alt={`Cover of ${b.title} by ${b.author}`}
                          width={56}
                          height={80}
                          sizes="56px"
                          className="h-20 w-14 shrink-0 rounded-sm object-cover"
                        />
                        <span className="flex min-w-0 flex-col">
                          <span className="font-display text-base leading-snug group-hover:text-brand-ink">{b.title}</span>
                          <span className="text-xs text-muted">
                            {b.author} · {b.year}
                          </span>
                          <span className="mt-1 text-sm text-muted">{r.note}</span>
                          <span className="mt-auto pt-1.5 text-xs font-semibold text-brand-ink">{t.openArchive} ↗</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          {g.sources && (
            <section data-silent className="mb-8 text-sm">
              <h2 className="label">{t.sources}</h2>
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

          <section data-silent className="card relative overflow-hidden p-6">
            <div className="wash -top-12 -right-12 h-40 w-40 bg-brand/40" />
            <p className="eyebrow">{t.practise}</p>
            <div className="relative mt-3 flex flex-wrap gap-2">
              {g.practice.map((p) => {
                const href = localPath(p.href, lang);
                return (
                  <Link key={p.href} href={href} className="btn-outline">
                    {p.label}
                    {href === p.href && t.inEnglish && ` (${t.inEnglish})`} →
                  </Link>
                );
              })}
            </div>
          </section>

          </div>
          <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            {prev ? (
              <Link href={localPath(`/learn/${prev.slug}`, lang)} className="card flex items-center gap-2 p-4 hover:text-brand-ink">
                <ArrowLeft className="h-4 w-4 shrink-0" /> {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={localPath(`/learn/${next.slug}`, lang)} className="card flex items-center justify-end gap-2 p-4 text-end hover:text-brand-ink">
                {next.title} <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
