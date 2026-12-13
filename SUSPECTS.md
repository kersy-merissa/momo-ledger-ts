# Suspects: risky code noticed before migrating

| # | File | Risk |
|---|------|------|
| 1 | cli.js | The amount from the command line is a string, so adding money can join text instead of adding numbers |
| 2 | cli.js | Uses == instead of === |
| 3 | cli.js | The transaction type is not checked, so a typo is saved |
| 4 | cli.js | A missing contact, agent code or phone is accepted |
| 5 | fees.js | Zero, negative and non-number amounts are not rejected |
| 6 | storage.js | JSON.parse is trusted without checking the data |
| 7 | ledger.js | Not every transaction has a contact |
| 8 | ledger.js | The balance can go below zero |
