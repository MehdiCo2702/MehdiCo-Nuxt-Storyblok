/**
 * Normalises headings in Storyblok rich text for the legal pages (AGB, Impressum).
 *
 * Editors pick heading sizes freely (e.g. h4 for the title, h5 for sections, plus empty headings
 * used as spacers). For a consistent look and exactly one <h1> per page:
 * - empty headings are removed
 * - the first heading becomes the page's <h1>
 * - the remaining heading levels are re-ranked from <h2> downwards, keeping their order
 * - if there is no heading at all, `fallbackTitle` is added as <h1>
 */
export function normalizeLegalHeadings(html: string, fallbackTitle: string): string {
  const withoutEmpty = html.replace(/<h([1-6])[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/h\1>/gi, '')

  const levels = [...withoutEmpty.matchAll(/<h([1-6])[\s>]/gi)].map(match => Number(match[1]))
  if (!levels.length) return `<h1>${escapeHtml(fallbackTitle)}</h1>${withoutEmpty}`

  const remainingLevels = [...new Set(levels.slice(1))].sort((a, b) => a - b)
  let isFirst = true

  return withoutEmpty.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_match, level: string, attrs: string, inner: string) => {
    const newLevel = isFirst ? 1 : Math.min(6, 2 + remainingLevels.indexOf(Number(level)))
    isFirst = false
    return `<h${newLevel}${attrs}>${inner}</h${newLevel}>`
  })
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
