# momo-ledger-ts

A command-line app that records mobile-money transactions (send, receive, withdraw and airtime), converted from JavaScript to strict TypeScript.

Note: the starter zip was not available, so the JavaScript version is a stand-in written from the workshop notes with AI help.

## How to run

Needs Node.js 22 or higher. Run `npm install` first.

| Command | What it does |
|---|---|
| `npm start -- list` | Shows transactions and the balance |
| `npm start -- summary` | Shows totals and top contacts |
| `npm start -- add send 2000 Eric` | Adds a transaction |
| `npm run web` | Shows the ledger at http://localhost:3000 |
| `npm run typecheck` | Checks the types |
| `npm test` | Runs the tests |

## Project structure

~~~text
momo-ledger-ts/
|-- data/transactions.json   Saved transactions
|-- src/
|   |-- types.ts             Data types
|   |-- cli.ts               Reads your command
|   |-- server.ts            Local web page
|   |-- storage.ts           Loads, checks and saves data
|   |-- ledger.ts            Adds and filters transactions
|   |-- fees.ts              Calculates fees
|   |-- summary.ts           Totals by type, month and contact
|   `-- format.ts            Formats money, dates and names
|-- tests/ledger.test.ts
|-- SUSPECTS.md
|-- FINDINGS.md
`-- tsconfig.json
~~~
