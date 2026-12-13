# JavaScript Projects

Welcome! This repository is a collection of small projects I built while learning JavaScript. Each folder contains one project. You do not need to know how the code works to try the browser-based projects: open the project page, use the controls, and see what happens.

## Projects at a glance

### [Weather App](./Weather-App/)
Choose a city and view its current weather, including temperature, humidity, and wind. It gets live information from an online weather service, so it needs an internet connection.

### [Drum Machine](./Drum-Machine/)
Play a set of drum sounds by clicking the pads or pressing the keys shown on them. The sounds are loaded from the internet.

### [Markdown to HTML Converter](./Markdown-to-HTML-Converter/)
Type simple Markdown text and see it converted into a formatted preview, along with the HTML code that creates that preview. Markdown is a lightweight way to add headings, links, emphasis, and other formatting to plain text.

### [Voting System](./Voting-System/)
A behind-the-scenes example of a poll: it creates choices, records votes from sample voters, and prints the totals. It runs in a terminal rather than showing a webpage.

### [Bank Account Management Program](./Bank-Account-Management-Program/)
A behind-the-scenes example of a bank account: it tracks deposits, withdrawals, and the remaining balance. It runs in a terminal rather than showing a webpage.

## Try a project

The Weather App, Drum Machine, and Markdown Converter are web pages. To try one:

1. Open its folder.
2. Open `index.html` in a web browser.
3. Use the controls on the page.

If your browser does not load a page correctly from a file, start a local web server from that project's folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

The Voting System and Bank Account Management Program are JavaScript examples without a webpage. To run them, install Node.js and run `node script.js` from the relevant project folder. The Voting System prints its sample results. The Bank Account program performs its sample transactions but does not print them automatically.

## About this collection

These projects are intended as small demonstrations of JavaScript fundamentals, not full production applications. Each project's README explains what that project does and how to try it.
