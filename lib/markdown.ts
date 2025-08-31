export function parseMarkdown(markdown: string): string {
  let html = markdown

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mb-4 mt-6" style="color: #09fcf5">$1</h3>')
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-4 mt-8" style="color: #09fcf5">$1</h2>')
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-6 mt-8" style="color: #09fcf5">$1</h1>')

  // Code blocks
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre class="bg-black border border-gray-600 rounded p-4 my-4 overflow-x-auto"><code class="text-sm font-mono text-gray-300">${escapeHtml(code.trim())}</code></pre>`
  })

  // Inline code
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="bg-gray-800 px-2 py-1 rounded text-sm font-mono" style="color: #09fcf5">$1</code>',
  )

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold" style="color: #09fcf5">$1</strong>')

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em class="italic text-gray-300">$1</em>')

  // Links
  html = html.replace(
    /\[([^\]]+)\]$$([^)]+)$$/g,
    '<a href="$2" class="underline hover:no-underline" style="color: #09fcf5" target="_blank" rel="noopener noreferrer">$1</a>',
  )

  // Unordered lists
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4 mb-2">• $1</li>')
  html = html.replace(/(<li.*<\/li>)/s, '<ul class="my-4">$1</ul>')

  // Ordered lists
  html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-4 mb-2 list-decimal">$1</li>')

  // Line breaks
  html = html.replace(/\n\n/g, '</p><p class="mb-4">')
  html = html.replace(/\n/g, "<br>")

  // Wrap in paragraphs
  html = `<p class="mb-4">${html}</p>`

  // Clean up empty paragraphs
  html = html.replace(/<p class="mb-4"><\/p>/g, "")

  return html
}

function escapeHtml(text: string): string {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}
