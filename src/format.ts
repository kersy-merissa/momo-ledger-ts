export function formatMoney(amount: number): string {
  return amount.toLocaleString("en-US") + " RWF";
}

export function formatDate(date: string): string {
  return new Date(date).toISOString().slice(0, 10);
}
