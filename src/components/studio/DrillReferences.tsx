"use client";

import { SafeThumb } from "@/components/SafeImage";
import Link from "next/link";
import { useState } from "react";
import type { RefLite } from "@/lib/taxonomy";

const PAGE = 12;

export function DrillReferences({ items }: { items: { ref: RefLite; href: string; used: boolean }[] }) {
  const [shown, setShown] = useState(PAGE);
  return (
    <>
      <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {items.slice(0, shown).map(({ ref, href, used }) => (
          <li key={ref.id}>
            <Link href={href} className="group block">
              <span className="relative block overflow-hidden rounded-xl bg-surface-3">
                <SafeThumb src={ref.src} alt="" className="aspect-[3/4] w-full object-cover transition group-hover:scale-105" compact />
                {used && <span className="absolute top-1.5 left-1.5 rounded-full bg-black/65 px-2 py-0.5 text-xs font-semibold text-white">Drawn</span>}
              </span>
              <span className="mt-1 block truncate text-xs font-medium group-hover:text-brand-ink">{ref.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      {shown < items.length && (
        <button type="button" className="btn-outline mt-4" onClick={() => setShown((n) => n + PAGE)}>
          Show more ({items.length - shown} left)
        </button>
      )}
    </>
  );
}
