import type { Transaction, TransactionType } from "./types.js";

export function totalsByType(transactions: Transaction[]): Partial<Record<TransactionType, number>> {
  const totals: Partial<Record<TransactionType, number>> = {};
  for (const t of transactions) {
    totals[t.type] = (totals[t.type] ?? 0) + t.amount;
  }
  return totals;
}

export function totalsByMonth(transactions: Transaction[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const t of transactions) {
    const month = t.date.slice(0, 7);
    totals[month] = (totals[month] ?? 0) + t.amount;
  }
  return totals;
}

export function topContacts(transactions: Transaction[], limit = 3): [string, number][] {
  const totals: Record<string, number> = {};
  for (const t of transactions) {
    if ("contact" in t) {
      totals[t.contact] = (totals[t.contact] ?? 0) + t.amount;
    }
  }
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}
