"use client";

import { useId, useState } from "react";
import { useSaved } from "@/components/useSaved";
import { artPrice, earnedPerHour, FIRST_PRICE, type PriceInputs } from "@/lib/art-price";
import type { Lang } from "@/lib/i18n";

const MAX: Record<keyof PriceInputs, number> = { materials: 1_000_000, hours: 1000, rate: 100_000, packing: 1_000_000, extra: 200, fee: 90 };
const KEYS = Object.keys(MAX) as (keyof PriceInputs)[];

type Field = [label: string, help: string];

const EN = {
  name: "Price calculator",
  fields: {
    materials: ["Materials, ₹", "Paper, pencils and board used for this piece"],
    hours: ["Hours", "Drawing, messages and packing"],
    rate: ["Your wage for an hour, ₹", "Not sure? Work it out below"],
    packing: ["Packing and delivery, ₹", "Boards, box and courier"],
    extra: ["Something extra, %", "Quiet weeks, spoiled paper, new tools"],
    fee: ["Seller's fee, %", "0 for your own page, 40 for Saatchi Art"],
  } as Record<keyof PriceInputs, Field>,
  charge: "Charge",
  advance: (n: string) => `${n} before you start`,
  work: "Your hours",
  costs: "Materials, packing and delivery",
  extra: "Something extra",
  fee: "Seller's fee",
  wageTitle: "What should I earn for an hour?",
  need: "What you need each month, ₹",
  week: "Hours a week on paid art",
  weekHelp: "Only hours a client pays for",
  wage: (n: string) => `That is about ${n} an hour.`,
  use: "Use this",
  checkTitle: "Check a price someone offers you",
  asked: "Their price, ₹",
  type: "Type a price to see what it pays you.",
  lose: (n: string) => `You would lose ${n} on this.`,
  earn: (n: string, less?: string) => `You would earn ${n} an hour${less ? `, less than your ${less}.` : "."}`,
};

const TEXT: Record<Lang, typeof EN> = {
  en: EN,
  hi: {
    name: "दाम का कैलकुलेटर",
    fields: {
      materials: ["सामान, ₹", "इस चित्र का कागज़, पेंसिल और बोर्ड"],
      hours: ["घंटे", "चित्र बनाना, मैसेज और पैकिंग"],
      rate: ["आपके एक घंटे के पैसे, ₹", "पता नहीं? नीचे निकालिए"],
      packing: ["पैकिंग और डिलीवरी, ₹", "बोर्ड, डिब्बा और कूरियर"],
      extra: ["कुछ ऊपर, %", "खाली हफ़्ते, खराब कागज़, नया सामान"],
      fee: ["बेचने वाली साइट की फ़ीस, %", "अपने पेज के लिए 0, Saatchi Art के लिए 40"],
    },
    charge: "इतने लीजिए",
    advance: (n) => `${n} शुरू करने से पहले`,
    work: "आपके घंटे",
    costs: "सामान, पैकिंग और डिलीवरी",
    extra: "कुछ ऊपर",
    fee: "साइट की फ़ीस",
    wageTitle: "मुझे एक घंटे के कितने मिलने चाहिए?",
    need: "आपको हर महीने कितना चाहिए, ₹",
    week: "हफ़्ते में पैसे वाले काम के घंटे",
    weekHelp: "सिर्फ़ वे घंटे जिनके ग्राहक पैसे देता है",
    wage: (n) => `यानी करीब ${n} घंटा।`,
    use: "यही लगाएँ",
    checkTitle: "किसी ने दाम बताया है? जाँचिए",
    asked: "उनका दाम, ₹",
    type: "दाम लिखिए और देखिए कि आपको क्या मिलेगा।",
    lose: (n) => `इसमें आपका ${n} का नुकसान होगा।`,
    earn: (n, less) => `आपको ${n} घंटा मिलेगा${less ? `, जो आपके ${less} से कम है।` : "।"}`,
  },
};

const number = (value: unknown, max: number, or: number) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(0, n)) : or;
};

function clean(stored: unknown): PriceInputs {
  const from = (stored ?? {}) as Partial<PriceInputs>;
  return Object.fromEntries(KEYS.map((k) => [k, number(from[k] ?? FIRST_PRICE[k], MAX[k], FIRST_PRICE[k])])) as PriceInputs;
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

export function PriceCalculator({ lang = "en" }: { lang?: Lang }) {
  const t = TEXT[lang];
  const [p, save] = useSaved("gw-art-price", FIRST_PRICE, clean);
  const [asked, setAsked] = useState<number | "">("");
  const [need, setNeed] = useState(20000);
  const [week, setWeek] = useState(20);
  const r = artPrice(p);
  const wage = week > 0 ? Math.ceil(need / (week * 4.3) / 10) * 10 : 0;
  const perHour = asked === "" ? 0 : earnedPerHour(p, asked);
  const parts: [string, number][] = [
    [t.work, r.work],
    [t.costs, r.costs],
    [t.extra, r.extra],
    ...(r.fee ? ([[t.fee, r.fee]] as [string, number][]) : []),
  ];
  return (
    <section className="card mt-5 p-5" aria-label={t.name} data-silent data-testid="price-calculator">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {KEYS.map((k) => (
          <NumberField key={k} label={t.fields[k][0]} help={t.fields[k][1]} max={MAX[k]} value={p[k]} onChange={(n) => save({ ...p, [k]: n })} />
        ))}
      </div>
      <div className="mt-5 grid gap-5 rounded-lg bg-surface-2 p-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div aria-live="polite">
          <span className="block text-sm text-muted">{t.charge}</span>
          <strong className="block font-display text-4xl text-fg" data-testid="price">
            {rupees(r.price)}
          </strong>
          <span className="block text-sm text-muted">{t.advance(rupees(r.advance))}</span>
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
        <summary className="cursor-pointer text-sm font-semibold text-fg">{t.wageTitle}</summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <NumberField label={t.need} max={10_000_000} value={need} onChange={setNeed} />
          <NumberField label={t.week} help={t.weekHelp} max={100} value={week} onChange={setWeek} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium text-fg">{t.wage(rupees(wage))}</span>
          <button type="button" className="tool-btn" disabled={!wage} onClick={() => save({ ...p, rate: wage })}>
            {t.use}
          </button>
        </div>
      </details>
      <details className="mt-4 border-t border-fg/10 pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-fg">{t.checkTitle}</summary>
        <div className="mt-3 grid items-end gap-4 sm:grid-cols-2">
          <NumberField label={t.asked} max={100_000_000} value={asked} onChange={setAsked} />
          <span className="text-sm" aria-live="polite">
            {asked === "" || !p.hours ? t.type : perHour < 0 ? t.lose(rupees(-perHour * p.hours)) : t.earn(rupees(perHour), perHour < p.rate ? rupees(p.rate) : undefined)}
          </span>
        </div>
      </details>
    </section>
  );
}
