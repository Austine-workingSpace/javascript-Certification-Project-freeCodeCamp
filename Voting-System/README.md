# Voting System

This project demonstrates the basic logic behind a poll. It creates a few choices, records sample votes, prevents the same voter from voting twice for the same choice, and prints the totals.

There is no webpage or voting form: the example data and poll actions are in the JavaScript file.

## Example poll

The script creates three destination choices: Turkey, Morocco, and Japan. It then records four sample votes. The resulting totals are:

- Turkey: 2 votes
- Morocco: 1 vote
- Japan: 1 vote

## Try it

Install [Node.js](https://nodejs.org/) if it is not already installed. In a terminal, move into this folder and run:

```bash
node script.js
```

The results will be printed in the terminal.

## Project file

- `script.js` contains the poll, sample votes, and results display.

## In plain language

The program keeps each choice and its voters together. It remembers voters by their IDs, so it can check whether a voter has already voted for that particular choice. The example uses JavaScript's `Map` and `Set` collections for this.
