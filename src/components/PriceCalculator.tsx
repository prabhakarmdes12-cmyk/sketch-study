"use client";

import { useId, useState } from "react";
import { useSaved } from "@/components/useSaved";
import { artPrice, earnedPerHour, FIRST_PRICE, type PriceInputs } from "@/lib/art-price";

const FIELDS: { key: keyof PriceInputs; label: string; help: string; max: number }[] = [
  { key: "materials", label: "Materials, ₹", help: "Paper, pencils and board used for this piece", max: 1_000_000 },
  { key: "hours", label: "Hours", help: "Drawing, messages and packing", max: 1000 },
  { key: "rate", label: "Your wage for an hour, ₹", help: "Not sure? Work it out below", max: 100_000 },
  { key: "packing", label: "Packing and delivery, ₹", help: "Boards, box and courier", max: 1_000_000 },
  { key: "extra", label: "Something extra, %", help: "Quiet weeks, spoiled paper, new tools", max: 200 },
  { key: "fee", label: "Seller's fee, %", help: "0 for your own page, 40 for Saatchi Art", max: 90 },
];

const number = (value: unknown, max: number, or: number) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : or;
};

function clean(stored: unknown): PriceInputs {
  const from = (stored ?? {}) as Partial<PriceInputs>;
  return Object.fromEntries(FIELDS.map((f) => [f.key, number(from[f.key] ?? FIRST_PRICE[f.key], f.max, FIRST_PRICE[f.key])])) as PriceInputs;
}

const rupees = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;

/** A number box that may be empty while someone types. */
function NumberField({ label, help, value, max, onChange }: { label: string; help?: string; value: number | ""; max: number; onChange: (n: number) => void }) {
  const id = useId();
  const [draft, setDraft] = useState<string>();
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step="any"
        className="field-sm"
        aria-describedby={help && `${id}-help`}
        value={draft ?? value}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(number(e.target.value, max, 0));
        }}
        onBlur={() => setDraft(undefined)}
      />
      {help && (
        <span id={`${id}-help`} className="mt-1 block text-xs text-muted">
          {help}
        </span>
      )}
    </div>
  );
}

export function PriceCalculator() {
  const [p, save] = useSaved("gw-art-price", FIRST_PRICE, clean);
  const [asked, setAsked] = useState<number | "">("");
  const [need, setNeed] = useState(20000);
  const [week, setWeek] = useState(20);
  const r = artPrice(p);
  const wage = week > 0 ? Math.ceil(need / (week * 4.3) / 10) * 10 : 0;
  const perHour = asked === "" ? 0 : earnedPerHour(p, asked);
  const parts: [string, number][] = [
    ["Your hours", r.work],
    ["Materials, packing and delivery", r.costs],
    ["Something extra", r.extra],
    ...(r.fee ? ([["Seller's fee", r.fee]] as [string, number][]) : []),
  ];
  return (
    <section className="card mt-5 p-5" aria-label="Price calculator" data-testid="price-calculator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FIELDS.map((f) => (
          <NumberField key={f.key} label={f.label} help={f.help} max={f.max} value={p[f.key]} onChange={(n) => save({ ...p, [f.key]: n })} />
        ))}
      </div>
      <div className="mt-5 grid gap-5 rounded-lg bg-surface-2 p-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div aria-live="polite">
          <span className="block text-sm text-muted">Charge</span>
          <strong className="block font-display text-4xl text-fg" data-testid="price">
            {rupees(r.price)}
          </strong>
          <span className="block text-sm text-muted">{rupees(r.advance)} before you start</span>
        </div>
        <dl className="space-y-1 text-sm">
          {parts.map(([name, amount]) => (
            <div key={name} className="flex justify-between gap-4">
              <dt className="text-muted">{name}</dt>
              <dd className="font-medium text-fg">{rupees(amount)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <details className="mt-4 border-t border-fg/10 pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-fg">What should I earn for an hour?</summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <NumberField label="What you need each month, ₹" max={10_000_000} value={need} onChange={setNeed} />
          <NumberField label="Hours a week on paid art" help="Only hours a client pays for" max={100} value={week} onChange={setWeek} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span>
            That is about <strong>{rupees(wage)}</strong> an hour.
          </span>
          <button type="button" className="tool-btn" disabled={!wage} onClick={() => save({ ...p, rate: wage })}>
            Use this
          </button>
        </div>
      </details>
      <details className="mt-4 border-t border-fg/10 pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-fg">Check a price someone offers you</summary>
        <div className="mt-3 grid items-end gap-4 sm:grid-cols-2">
          <NumberField label="Their price, ₹" max={100_000_000} value={asked} onChange={setAsked} />
          <span className="text-sm" aria-live="polite">
            {asked === "" || !p.hours ? "Type a price to see what it pays you." : perHour < 0 ? <>You would lose {rupees(-perHour * p.hours)} on this.</> : <>You would earn <strong>{rupees(perHour)}</strong> an hour{perHour < p.rate ? `, less than your ${rupees(p.rate)}.` : "."}</>}
          </span>
        </div>
      </details>
    </section>
  );
}
