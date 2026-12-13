# Bank Account Management Program

This project is a small example of how a program can keep track of a bank account. It starts with a balance of zero, performs a few example deposits and withdrawals, and keeps a record of the transactions.

There is no webpage or graphical interface. The account is represented by a JavaScript object in the code.

## What the example demonstrates

- **Depositing:** adds a positive amount to the balance.
- **Withdrawing:** subtracts money only if the amount is positive and the account has enough money.
- **Checking the balance:** returns a message with the current amount.
- **Reviewing transactions:** gathers deposits and withdrawals separately.

The example in the script deposits `$200`, then `$100`, withdraws `$50` and `$25`, and deposits another `$50`. The final balance is `$275`.

## Project file

- `script.js` contains the account and its example transactions.

## Try it

Install [Node.js](https://nodejs.org/) if it is not already installed. In a terminal, move into this folder and run:

```bash
node script.js
```

The example runs but does not print its results automatically. To see the returned messages, edit the example calls in `script.js` to pass them to `console.log()`.

## In plain language

The `BankAccount` class is a reusable recipe for making accounts. Each account remembers its own balance and transaction list. Methods such as `deposit()` and `withdraw()` are the actions that can be performed on an account.
