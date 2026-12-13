# Findings

First run of `npm run typecheck` with checkJs: 27 errors in 7 files.

| # | Bug / risk | File | How TypeScript found it | Fix |
|---|------------|------|-------------------------|-----|
| 1 | agentCode, phone and contact are added to an object that does not declare them | cli.js | TS2339 | Model each transaction type (planned) |
| 2 | Function inputs have no types, so any value is accepted | most files | TS7006 | Add parameter types (planned) |
| 3 | Totals are stored in objects with no declared keys | summary.js | TS7053 | Type the totals (planned) |

Not caught yet: the amount from the command line is a string.
