export function totalsByType(transactions) {
  const totals = {};
  for (const t of transactions) {
    totals[t.type] = (totals[t.type] || 0) + t.amount;
  }
  return totals;
}

export function totalsByMonth(transactions) {
  const totals = {};
  for (const t of transactions) {
    const month = t.date.slice(0, 7);
    totals[month] = (totals[month] || 0) + t.amount;
  }
  return totals;
}

export function topContacts(transactions, limit = 3) {
  const totals = {};
  for (const t of transactions) {
    if (t.contact) {
      totals[t.contact] = (totals[t.contact] || 0) + t.amount;
    }
  }
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}
