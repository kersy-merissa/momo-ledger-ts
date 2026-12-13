import { assertNever, type Transaction } from "./types.js";

export function formatMoney(amount: number): string {
  return amount.toLocaleString("en-US") + " RWF";
}

export function formatDate(date: string): string {
  return new Date(date).toISOString().slice(0, 10);
}

export function counterparty(t: Transaction): string {
  switch (t.type) {
    case "send":
    case "receive":
      return t.contact;
    case "withdraw":
      return t.agentCode;
    case "airtime":
      return t.phone;
    default:
      return assertNever(t);
  }
}
