const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let markdown = markdownInput.value;

  // Convert headings
  markdown = markdown.replace(
    /^\s*### (.+)$/gm,
    "<h3>$1</h3>"
  );

  markdown = markdown.replace(
    /^\s*## (.+)$/gm,
    "<h2>$1</h2>"
  );

  markdown = markdown.replace(
    /^\s*# (.+)$/gm,
    "<h1>$1</h1>"
  );

  // Convert images
  markdown = markdown.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img alt="$1" src="$2">'
  );

  // Convert links
  markdown = markdown.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2">$1</a>'
  );

  // Convert bold
  markdown = markdown.replace(
    /\*\*(.*?)\*\*/g,
    "<strong>$1</strong>"
  );

  markdown = markdown.replace(
    /__(.*?)__/g,
    "<strong>$1</strong>"
  );

  // Convert italic
  markdown = markdown.replace(
    /\*(.*?)\*/g,
    "<em>$1</em>"
  );

  markdown = markdown.replace(
    /_(.*?)_/g,
    "<em>$1</em>"
  );

  // Convert blockquotes
  markdown = markdown.replace(
    /^\s*>\s(.+)$/gm,
    "<blockquote>$1</blockquote>"
  );

  return markdown;
}

markdownInput.addEventListener("input", () => {
  const html = convertMarkdown();

  // Display raw HTML
  htmlOutput.textContent = html;

  // Render HTML
  preview.innerHTML = html;
});

// Initial conversion
const initialHTML = convertMarkdown();
htmlOutput.textContent = initialHTML;
preview.innerHTML = initialHTML;