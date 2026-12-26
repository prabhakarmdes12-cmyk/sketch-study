import { studioWord } from "@/lib/studio-words";
/* eslint-disable @next/next/no-img-element */
import { SafeThumb } from "@/components/SafeImage";
import Link from "next/link";
import type { JournalStudy } from "@/lib/data";
import { rubricAverage } from "@/lib/rubric";
import { STUDY_MEDIUMS, formatDuration, labelFor } from "@/lib/taxonomy";

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "2-digit" }).format(d);

/** Drawings in order, oldest on the left, optionally led by the reference itself. */
export function EvolutionStrip({ studies, reference, imageSrc, lang = "en" }: { studies: JournalStudy[]; imageSrc: (id: number) => string; reference?: { src: string; title: string; slug: string }; lang?: "en" | "hi" }) {
  return (
    <ol className="mt-4 flex snap-x gap-3 overflow-x-auto pb-3" aria-label={studioWord("drawingsOrder", lang)} data-testid="evolution">
      {reference && (
        <li className="w-36 shrink-0 snap-start sm:w-44">
          <Link href={`/library/${reference.slug}`} className="block">
            <SafeThumb src={reference.src} alt={reference.title} className="aspect-[4/5] w-full rounded-xl bg-surface-2 object-cover ring-2 ring-brand/50" />
          </Link>
          <p className="mt-1.5 text-xs font-semibold text-brand-ink">{studioWord("referenceWord", lang)}</p>
        </li>
      )}
      {studies.map((s, i) => {
        const score = rubricAverage(s.rubric) ?? s.rating;
        return (
          <li key={s.id} className="w-36 shrink-0 snap-start sm:w-44">
            {s.imageId ? (
              <a href={imageSrc(s.imageId)} target="_blank" rel="noreferrer">
                <img src={imageSrc(s.imageId)} alt={lang === "hi" ? `अभ्यास ${i + 1}, ${s.refTitle ?? "हटाया गया संदर्भ"}` : `Drawing ${i + 1}, ${s.refTitle ?? "removed reference"}`} className="aspect-[4/5] w-full rounded-xl bg-surface-2 object-cover" loading="lazy" />
              </a>
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center rounded-xl bg-surface-2 p-3 text-center text-xs text-muted">{studioWord("noPhoto", lang)}</div>
            )}
            <p className="mt-1.5 flex justify-between text-xs">
              <span className="font-semibold">
                {i + 1}. {fmtDate(s.createdAt)}
              </span>
              {score !== null && <span className="font-semibold text-amber">{Number.isInteger(score) ? score : score.toFixed(1)}/5</span>}
            </p>
            <p className="truncate text-xs text-muted">
              {formatDuration(s.durationSec)} · {labelFor(STUDY_MEDIUMS, s.medium)}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
