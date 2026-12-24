export type PriceInputs = { materials: number; hours: number; rate: number; packing: number; extra: number; fee: number };

export const FIRST_PRICE: PriceInputs = { materials: 150, hours: 8, rate: 150, packing: 200, extra: 20, fee: 0 };

/** Rounds up to a price that looks normal: to 50 below 2,000, to 100 below 10,000, then to 500. */
export function tidyPrice(n: number): number {
  const step = n < 2000 ? 50 : n < 10000 ? 100 : 500;
  return Math.ceil(n / step - 1e-9) * step;
}

/** What to charge so that costs, hours, something extra and the seller's fee are all covered. */
export function artPrice(p: PriceInputs) {
  const work = p.hours * p.rate;
  const costs = p.materials + p.packing;
  const extra = ((work + costs) * p.extra) / 100;
  const price = tidyPrice((work + costs + extra) / (1 - p.fee / 100));
  return { work, costs, extra, fee: (price * p.fee) / 100, price, advance: Math.ceil(price / 2) };
}

/** What each hour really earns at a given price, after costs and the seller's fee. */
export function earnedPerHour(p: PriceInputs, price: number): number {
  return p.hours > 0 ? (price * (1 - p.fee / 100) - p.materials - p.packing) / p.hours : 0;
}
