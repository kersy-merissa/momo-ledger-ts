import { createServer } from "node:http";
import { loadLedger } from "./storage.js";
import { formatMoney, formatDate } from "./format.js";

const FILE = new URL("../data/transactions.json", import.meta.url);
const PORT = 3000;

// Stops text from the data file being read as HTML
function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const server = createServer(async (req, res) => {
  const ledger = await loadLedger(FILE);
  const rows = ledger.transactions
    .map((t) => {
      const cells = [formatDate(t.date), t.type, formatMoney(t.amount), formatMoney(t.fee), t.contact || t.agentCode || t.phone];
      return "<tr>" + cells.map((c) => "<td>" + escapeHtml(c) + "</td>").join("") + "</tr>";
    })
    .join("");

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<title>momo-ledger</title>
<style>body{font-family:sans-serif;margin:2rem}td,th{border:1px solid #ccc;padding:6px 12px}table{border-collapse:collapse}</style>
<h1>momo-ledger</h1>
<p><strong>Balance: ${escapeHtml(formatMoney(ledger.balance))}</strong></p>
<table><tr><th>Date</th><th>Type</th><th>Amount</th><th>Fee</th><th>Who</th></tr>${rows}</table>`);
});

server.listen(PORT, "127.0.0.1", () => console.log(`Open http://localhost:${PORT}`));
