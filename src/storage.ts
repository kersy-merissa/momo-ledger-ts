import { readFile, writeFile } from "node:fs/promises";
import type { Ledger, Transaction } from "./types.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isTransaction(value: unknown): value is Transaction {
  if (!isRecord(value)) return false;
  const { id, amount, fee, date, type } = value;
  if (typeof id !== "string" || typeof date !== "string") return false;
  if (typeof amount !== "number" || typeof fee !== "number") return false;
  if (type === "send" || type === "receive") return typeof value.contact === "string";
  if (type === "withdraw") return typeof value.agentCode === "string";
  if (type === "airtime") return typeof value.phone === "string";
  return false;
}

function isLedger(value: unknown): value is Ledger {
  return (
    isRecord(value) &&
    typeof value.owner === "string" &&
    typeof value.balance === "number" &&
    Array.isArray(value.transactions) &&
    value.transactions.every(isTransaction)
  );
}

export async function loadLedger(file: string | URL): Promise<Ledger> {
  try {
    const raw: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!isLedger(raw)) throw new Error("Ledger file is corrupted");
    return raw;
  } catch (err) {
    if (err instanceof Error && "code" in err && err.code === "ENOENT") {
      return { owner: "me", balance: 0, transactions: [] };
    }
    throw err;
  }
}

export async function saveLedger(file: string | URL, ledger: Ledger): Promise<void> {
  await writeFile(file, JSON.stringify(ledger, null, 2));
}
