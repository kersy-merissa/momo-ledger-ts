# momo-ledger-ts

A command-line app that records mobile-money transactions (send, receive, withdraw and airtime), being converted from JavaScript to strict TypeScript.

Note: the starter zip was not available, so the JavaScript version is a stand-in written from the workshop notes with AI help.

## Requirements

Node.js 22 or higher.

## How to run

| Command | What it does |
|---|---|
| `node src/cli.js list` | Shows all transactions and the balance |
| `node src/cli.js summary` | Shows totals by type, by month and top contacts |
| `node src/cli.js add send 2000 Eric` | Adds a transaction (see Known issues) |

## Project structure

~~~text
momo-ledger-ts/
|-- data/
|   `-- transactions.json   Saved transactions
|-- src/
|   |-- cli.js              Reads your command and calls the other files
|   |-- storage.js          Loads and saves the JSON file
|   |-- ledger.js           Adds and filters transactions, updates balance
|   |-- fees.js             Calculates fees
|   |-- summary.js          Totals by type, month and contact
|   `-- format.js           Formats money and dates
|-- SUSPECTS.md             Risks noticed before migrating
|-- package.json
`-- README.md
~~~

## How it works

~~~text
Your command -> cli.js -> storage.js (loads transactions.json)
  add     -> ledger.js -> fees.js -> storage.js (saves)
  list    -> ledger.js -> format.js -> screen
  summary -> summary.js -> screen
~~~

## Fees (example values, not real tariffs)

| Amount in RWF | Fee |
|---|---|
| Up to 1,000 | 20 |
| Up to 10,000 | 100 |
| Up to 150,000 | 250 |
| Above 150,000 | 1,500 |

Receiving money is free.

## Known issues

The `add` command reads the amount as text, which can corrupt the balance. This will be fixed during the TypeScript conversion. See SUSPECTS.md.

## Migration progress

- [x] JavaScript version
- [x] SUSPECTS.md
- [ ] TypeScript with checkJs
- [ ] Data types
- [ ] Convert each file
- [ ] Turn off allowJs and finish FINDINGS.md
