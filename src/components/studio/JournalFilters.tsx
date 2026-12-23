"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

type Choice = { value: string; label: string; n: number };

export function JournalFilters({ groups }: { groups: { name: string; label: string; all: string; value: string; choices: Choice[] }[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function apply(name: string, value: string) {
    const params = new URLSearchParams();
    for (const g of groups) {
      const v = g.name === name ? value : g.value;
      if (v) params.set(g.name, v);
    }
    const query = params.toString();
    startTransition(() => router.push(query ? `/journal?${query}` : "/journal", { scroll: false }));
  }

  return (
    <div className={`flex flex-wrap gap-2 transition ${pending ? "opacity-60" : ""}`}>
      {groups.map((g) => (
        <select key={g.name} aria-label={g.label} className="field-sm w-auto max-w-56" value={g.value} onChange={(e) => apply(g.name, e.target.value)}>
          <option value="">{g.all}</option>
          {g.choices.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label} ({c.n})
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}
