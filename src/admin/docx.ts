import { readArticle } from './article-text'

/** More text than any article; a picture does not count, because only the text is unpacked. */
const LARGEST_TEXT = 50_000_000
/** Settings, pinyin above characters, what was deleted while changes are tracked, and a second copy of text boxes. */
const SKIP = new Set(['pPr', 'rPr', 'sectPr', 'tblPr', 'rt', 'del', 'moveFrom', 'instrText', 'Fallback'])

/** The title and the text of a Word file, a line for each paragraph and each cell of a table; null when it is none. */
export async function readDocx(name: string, bytes: Uint8Array) {
  const { unzipSync } = await import('fflate')
  let xml: Document
  try {
    const [part] = Object.values(unzipSync(bytes, { filter: (f) => /^word\/document\d*\.xml$/.test(f.name) && f.originalSize <= LARGEST_TEXT }))
    xml = new DOMParser().parseFromString(new TextDecoder().decode(part), 'application/xml')
  } catch {
    return null
  }
  const body = [...xml.documentElement.children].find((e) => e.localName === 'body')
  if (!body) return null

  const lines: string[] = []
  let heading = false
  const textOf = (parent: Element): string => [...parent.children].map((e) => {
    if (SKIP.has(e.localName)) return ''
    if (e.localName === 'p') {
      const text = textOf(e)
      const style = [...e.children].find((c) => c.localName === 'pPr')?.getElementsByTagNameNS('*', 'pStyle')[0]?.attributes[0]?.value ?? ''
      if (text.trim() && !lines.some((l) => l.trim())) heading = /^(title|heading1)$/i.test(style)
      lines.push(text)
      return ''
    }
    if (e.localName === 't') return e.textContent ?? ''
    if (e.localName === 'tab') return ' '
    return e.localName === 'br' || e.localName === 'cr' ? '\n' : textOf(e)
  }).join('')
  textOf(body)
  return readArticle(name, lines.join('\n'), heading)
}
