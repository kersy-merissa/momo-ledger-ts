import { calculateFee } from "./fees.js";
import type { Ledger, NewTransaction, Transaction } from "./types.js";

export function addTransaction(ledger: Ledger, tx: NewTransaction): Transaction {
  const fee = calculateFee(tx.amount, tx.type);
  const change = tx.type === "receive" ? tx.amount : -tx.amount - fee;
  if (ledger.balance + change < 0) throw new Error("Not enough money for this transaction");

  const newTx: Transaction = {
    ...tx,
    id: String(Date.now()),
    date: tx.date ?? new Date().toISOString(),
    fee,
  };
  ledger.transactions.push(newTx);
  ledger.balance += change;
  return newTx;
}

export function listTransactions(ledger: Ledger): Transaction[] {
  return ledger.transactions;
}

export function getByContact(ledger: Ledger, contact: string): Transaction[] {
  return ledger.transactions.filter(
    (t) => "contact" in t && t.contact.toLowerCase() === contact.toLowerCase()
  );
}
