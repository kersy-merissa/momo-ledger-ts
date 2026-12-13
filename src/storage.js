import { readFile, writeFile } from "node:fs/promises";

export async function loadLedger(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

export async function saveLedger(file, ledger) {
  await writeFile(file, JSON.stringify(ledger, null, 2));
}
