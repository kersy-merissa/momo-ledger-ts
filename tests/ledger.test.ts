import { describe, expect, it } from "vitest";
import { calculateFee } from "../src/fees.js";
import { addTransaction } from "../src/ledger.js";
import type { Ledger } from "../src/types.js";

const emptyLedger = (balance: number): Ledger => ({ owner: "me", balance, transactions: [] });

describe("calculateFee", () => {
  it("uses the lowest band at exactly 1,000", () => {
    expect(calculateFee(1_000, "send")).toBe(20);
  });
  it("is free to receive", () => {
    expect(calculateFee(5_000, "receive")).toBe(0);
  });
  it("rejects zero and negative amounts", () => {
    expect(() => calculateFee(0, "send")).toThrow(RangeError);
    expect(() => calculateFee(-5, "send")).toThrow(RangeError);
  });
});

describe("addTransaction", () => {
  it("takes the amount and the fee from the balance", () => {
    const ledger = emptyLedger(10_000);
    addTransaction(ledger, { type: "send", amount: 5_000, contact: "Eric" });
    expect(ledger.balance).toBe(4_900);
  });
  it("refuses to spend more than the balance", () => {
    const ledger = emptyLedger(100);
    expect(() => addTransaction(ledger, { type: "send", amount: 100, contact: "Eric" })).toThrow();
    expect(ledger.transactions).toHaveLength(0);
  });
});
