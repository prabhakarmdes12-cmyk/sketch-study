import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArrowRight, ExternalLink, Info, Pin, Upload } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { MASTER_GROUPS } from "@/lib/masters";

export const metadata: Metadata = pageMeta({
  title: "Portrait masters to study",
  description: "Portrait photographers and painters worth studying, with notes on what to look for and license-free references to practise each approach.",
  path: "/masters",
});

export default function MastersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Masters to study"
        title={
          <>
            Learn from the <span className="text-brand-ink">best eyes</span>
          </>
        }
      >
        Photographers and painters whose portraits repay close study, with notes on what to look for. Their own pictures stay on their own sites; the practice links open license-free references that use similar light.
      </PageHeader>

      <div className="mx-auto max-w-shell space-y-14 px-4 py-10 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-info/20 bg-info/5 p-4 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" />
          <p>
            <b className="text-fg">About copyright:</b> work by living photographers, and most images on Pinterest and DeviantArt, is all rights reserved, so it is linked rather than copied into this library. Everything stored here is Pexels-licensed, CC0 or public domain, and credited on its page.
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          {MASTER_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="tool-btn rounded-full px-3.5 py-2 text-sm">
              {g.title}
            </a>
          ))}
          <a href="#boards" className="tool-btn rounded-full px-3.5 py-2 text-sm">
            Pinterest &amp; DeviantArt
          </a>
        </nav>

        {MASTER_GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24">
            <h2 className="font-display text-3xl">{g.title}</h2>
            <p className="mt-1 max-w-3xl text-muted">{g.intro}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {g.people.map((m) => (
                <article key={m.name} className="card flex flex-col p-5">
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{m.name}</h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {m.aka ? `${m.aka} · ` : ""}
                      {m.origin}
                    </p>
                  </div>
                  <p className="mt-3 text-sm font-medium text-fg">{m.known}</p>
                  <p className="mt-2 text-sm text-muted">{m.style}</p>
                  <p className="label mt-4">What to study</p>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {m.study.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  {m.note && <p className="mt-3 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">{m.note}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {m.practice && (
                      <Link href={`/library?q=${encodeURIComponent(m.practice.q)}`} className="btn-primary">
                        {m.practice.label} <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {m.link && (
                      <a href={m.link.href} target="_blank" rel="noreferrer" className="btn-outline">
                        {m.link.label} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section id="boards" className="scroll-mt-24">
          <h2 className="font-display text-3xl">Studying from Pinterest and DeviantArt</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="card p-6">
              <Pin className="h-5 w-5 text-brand-ink" />
              <h3 className="mt-3 font-display text-xl">Collect by problem, not by prettiness</h3>
              <p className="mt-2 text-sm text-muted">
                Make one board per drawing problem: profiles, hands on faces, hard sunlight, turbans and veils. A board of 20 images that share one lighting pattern teaches more than 200 mixed favourites.
              </p>
            </div>
            <div className="card p-6">
              <Info className="h-5 w-5 text-brand-ink" />
              <h3 className="mt-3 font-display text-xl">Check the terms before you post</h3>
              <p className="mt-2 text-sm text-muted">
                Drawing from a found photo for private practice is ordinary study. Sharing or selling the result is different: use stock accounts that state their rules (many DeviantArt stock artists ask for credit), or ask the photographer.
              </p>
            </div>
            <div className="card p-6">
              <Upload className="h-5 w-5 text-brand-ink" />
              <h3 className="mt-3 font-display text-xl">Bring your own into the tools</h3>
              <p className="mt-2 text-sm text-muted">
                Photos you took yourself, or images you have the right to use, can be added from your gallery or camera and get every tool here: paper frames, grids, value filters and timed practice.
              </p>
              <Link href="/upload" className="mt-3 inline-block text-sm font-semibold text-brand-ink hover:underline">
                Add a reference →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
