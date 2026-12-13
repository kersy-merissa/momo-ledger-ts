import { loadLedger, saveLedger } from "./storage.js";
import { addTransaction, listTransactions } from "./ledger.js";
import { totalsByType, totalsByMonth, topContacts } from "./summary.js";
import { formatMoney, formatDate } from "./format.js";

const FILE = new URL("../data/transactions.json", import.meta.url);
const [command, type, amount, who] = process.argv.slice(2);
const ledger = await loadLedger(FILE);

if (command == "add") {
  const tx = { type, amount };
  if (type == "withdraw") tx.agentCode = who;
  else if (type == "airtime") tx.phone = who;
  else tx.contact = who;

  const saved = addTransaction(ledger, tx);
  await saveLedger(FILE, ledger);
  console.log("Added " + saved.type + ": " + formatMoney(saved.amount) + " (fee " + formatMoney(saved.fee) + ")");
} else if (command == "list") {
  for (const t of listTransactions(ledger)) {
    const other = t.contact || t.agentCode || t.phone;
    console.log(formatDate(t.date), t.type, formatMoney(t.amount), other);
  }
  console.log("Balance:", formatMoney(ledger.balance));
} else if (command == "summary") {
  console.log("By type:", totalsByType(ledger.transactions));
  console.log("By month:", totalsByMonth(ledger.transactions));
  console.log("Top contacts:", topContacts(ledger.transactions));
} else {
  console.log("Usage: node src/cli.js <add|list|summary> [type] [amount] [who]");
}
