# Markdown to HTML Converter

This webpage lets you type simple Markdown and immediately see two results: the HTML code created from your text, and a preview of how that HTML looks in a browser.

Markdown is a lightweight way to format ordinary text. For example, putting `# ` before a line makes it a heading.

## How to use it

1. Open the page.
2. Type or paste Markdown in the **Markdown Input** box.
3. Read the generated code in **Raw HTML Output**.
4. See the formatted result in **HTML Preview**.

The converter recognizes:

| Write this | To get |
| --- | --- |
| `# Heading`, `## Heading`, or `### Heading` | A large, medium, or small heading |
| `**bold**` or `__bold__` | **Bold text** |
| `*italic*` or `_italic_` | *Italic text* |
| `[FreeCodeCamp](https://freecodecamp.org)` | A clickable link |
| `![Description](image-url)` | An image |
| `> A quotation` | A quotation block |

This is a learning project that recognizes these common patterns; it is not a complete Markdown tool.

## Run it

Open `index.html` in a browser. If your browser does not load it correctly from the file, start a local web server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project files

- `index.html` contains the text input, code output, and preview.
- `styles.css` controls the page layout.
- `script.js` converts the text and refreshes the output as you type.
