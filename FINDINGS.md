# Findings

First run of `npm run typecheck` with checkJs: 27 errors in 7 files. After the conversion: 0 errors.

## Reported by the compiler

| # | Bug / risk | File | How TypeScript found it | Fix |
|---|------------|------|-------------------------|-----|
| 1 | agentCode, phone and contact were added to an object that did not declare them | cli | TS2339 | Discriminated union |
| 2 | Function inputs accepted any value | most files | TS7006 | Parameter and return types |
| 3 | Totals were stored in objects with no declared keys | summary | TS7053 | Record types |

## Found by review while adding types

| # | Bug / risk | File | Fix |
|---|------------|------|-----|
| 4 | The amount stayed a string, so receiving money joined text onto the balance | cli | parseAmount |
| 5 | Any word was accepted as a transaction type | cli | parseType |
| 6 | A missing contact, agent code or phone was saved | cli | Checked before adding |
| 7 | Zero and negative amounts were accepted | fees | RangeError |
| 8 | The JSON file was trusted without checks | storage | Type guards |
| 9 | The balance could go below zero | ledger | Checked before adding |
