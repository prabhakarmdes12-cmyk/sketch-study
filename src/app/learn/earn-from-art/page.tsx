import Link from "next/link";
import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PriceCalculator } from "@/components/PriceCalculator";
import { PageHeader, RefImage } from "@/components/ui";
import { BUSINESS_GUIDES, BUSINESS_PATH } from "@/lib/business-guides";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const DESCRIPTION = "Twelve free chapters for new artists in India: pricing, portfolio, finding clients, commissions, agreements, packing, tax and a 90-day plan, with messages to copy.";

export const metadata: Metadata = pageMeta({ title: "Earn from your art: a free guide for new artists", description: DESCRIPTION, path: BUSINESS_PATH });

const PARTS: [string, string, number, number][] = [
  ["Get ready", "Decide what to sell, prove you can do it and know your price.", 0, 3],
  ["Find clients", "People you know first, then places near you, then online.", 3, 5],
  ["Do the work well", "Clear steps, a written agreement and safe delivery.", 5, 8],
  ["Make it last", "Money, more income, hard days and a plan you can follow.", 8, 12],
];

export default function EarnPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(["Learn", "/learn"], ["Earn from your art", BUSINESS_PATH])]} />
      <PageHeader eyebrow="Art as work" title="Earn from your art">
        Twelve short chapters that take you from “I can draw” to paid work, in order. Everything is free, with messages to copy, an agreement, a price calculator and a 90-day plan.
      </PageHeader>
      <div className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        <section className="card grid overflow-hidden md:grid-cols-[1fr_280px]">
          <div className="p-6">
            <h2 className="font-display text-2xl">Short of time? Do these three things</h2>
            <ol className="mt-4 space-y-3">
              {[
                ["Know your price", "/learn/art-pricing", "Most new artists charge for paper and forget their hours."],
                ["Take half before you start", "/learn/art-commission-steps", "It ends most problems before they begin."],
                ["Write down who owns the copyright", "/learn/art-agreement-rights", "In India, a client who pays for a portrait owns it unless you agree otherwise."],
              ].map(([title, href, why], i) => (
                <li key={href} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <span>
                    <Link href={href} className="font-semibold text-brand-ink hover:underline">
                      {title}
                    </Link>
                    <span className="block text-sm text-muted">{why}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Link href="/library/muse-chanda" className="relative block h-64 md:h-auto">
            <RefImage src="/refs/muse-chanda.jpg" alt="AI-generated study: a puppet maker paints a wooden king's face" width={864} height={1152} sizes="(max-width: 768px) 100vw, 280px" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
          </Link>
        </section>

        {PARTS.map(([title, about, from, to]) => (
          <section key={title}>
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-1 text-sm text-muted">{about}</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" start={from + 1}>
              {BUSINESS_GUIDES.slice(from, to).map((g, i) => (
                <li key={g.slug}>
                  <Link href={`/learn/${g.slug}`} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5">
                    <span className="flex items-center justify-between text-xs text-muted">
                      <span className="chip">Chapter {from + i + 1}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {g.minutes} min
                      </span>
                    </span>
                    <h3 className="mt-3 font-display text-xl group-hover:text-brand-ink">{g.title}</h3>
                    <p className="mt-2 text-sm text-muted">{g.summary}</p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="price">
          <h2 className="font-display text-2xl">Price calculator</h2>
          <p className="mt-1 text-sm text-muted">Change the numbers to your own. They stay on your device.</p>
          <PriceCalculator />
        </section>
        <p className="text-sm text-muted">
          Prices, tax and law here are for India and were checked in December 2026. They are general information, not legal or tax advice. Nobody can promise you an income from art, and this guide doesn&apos;t.
        </p>
      </div>
    </>
  );
}
