export function formatMoney(amount) {
  return amount.toLocaleString("en-US") + " RWF";
}

export function formatDate(date) {
  return new Date(date).toISOString().slice(0, 10);
}
