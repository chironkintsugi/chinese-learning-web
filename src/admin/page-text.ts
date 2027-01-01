import { countHanzi, type FetchedPage } from '@schinese/shared'
import { clean, hasHanzi, isTranslation, withoutGaps } from './article-text'

/** Never part of an article. rt is pinyin above characters. */
const DROP = 'script,style,noscript,template,nav,header,footer,aside,form,button,select,textarea,iframe,svg,video,audio,canvas,object,figcaption,rt,rp,[hidden],[aria-hidden="true"],[style*="display:none" i],[style*="display: none" i]'
/** Names that sites give to what stands around an article. */
const AROUND = /(?:^|[-_\s])(?:comments?|related|recommend\w*|side-?bar|breadcrumbs?|share|copyright|pagination|pager|ads?|advert\w*|login|foot(?:er)?|nav(?:bar)?|menu|toolbar|hot|rank\w*|info-?box|nav-?box|hatnote|toc|editsection|references?|reflist)(?:[-_\s]|$)/i
const MAIN = '[itemprop="articleBody"],article,main,#js_content'
const BLOCK = new Set('address article blockquote body center dd div dl dt fieldset figure h1 h2 h3 h4 h5 h6 hr li main ol p pre section table tbody td th thead tr ul'.split(' '))
/** Who wrote it and when, as it stands above or below a text. */
const ABOUT = /^[（(【[]?(?:来源|作者|编辑|责任编辑|责编|记者|发布时间|发布日期|时间|日期|阅读|浏览)[^：:。]{0,6}[：:][^。！？]{0,60}$/
const PUNCTUATION = /[，。！？；：]/

const isLink = (node: Node) => !!node.parentElement?.closest('a')
const textNodes = (root: Element) => {
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const out: Text[] = []
  while (walker.nextNode()) out.push(walker.currentNode as Text)
  return out
}

/** How many characters of running text each element holds; links and menus do not count. */
function weigh(body: Element) {
  const weights = new Map<Element, number>()
  for (const node of textNodes(body)) {
    const n = isLink(node) ? 0 : countHanzi(node.data)
    if (!n) continue
    let block = node.parentElement!
    while (!BLOCK.has(block.localName) && block.parentElement) block = block.parentElement
    if (!PUNCTUATION.test(block.textContent ?? '')) continue
    for (let e: Element | null = node.parentElement; e; e = e.parentElement) weights.set(e, (weights.get(e) ?? 0) + n)
  }
  return (e: Element) => weights.get(e) ?? 0
}

/** The element with the article in it: as small as possible, but with nearly all of the running text. */
function mainOf(body: Element): Element {
  const weight = weigh(body)
  const [named] = [...body.querySelectorAll(MAIN)].filter((e) => weight(e) >= weight(body) * 0.3).sort((a, b) => weight(b) - weight(a))
  let found = named ?? body
  const enough = weight(found) * 0.85
  if (!enough) return found
  for (;;) {
    const inner = [...found.children].find((e) => weight(e) >= enough)
    if (!inner) return found
    found = inner
  }
}

/** A line for each block and each line break; an empty one where the page leaves a gap with two line breaks. */
function linesOf(root: Element): string[] {
  const lines: string[] = []
  let text = ''
  let linked = 0
  const end = () => {
    const line = withoutGaps(clean(text))
    // A line that is mostly links leads somewhere else
    if (line && linked <= countHanzi(line) * 0.6) lines.push(line)
    text = ''
    linked = 0
  }
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const part = (node as Text).data.replace(/\s+/g, ' ')
      text += part
      if (isLink(node)) linked += countHanzi(part)
    } else if (node instanceof Element) {
      if (node.localName === 'br') {
        if (text.trim()) end()
        else if (lines.at(-1)) lines.push('')
        return
      }
      const block = BLOCK.has(node.localName)
      if (block) end()
      node.childNodes.forEach(walk)
      if (block) end()
    }
  }
  walk(root)
  end()
  return lines
}

function titleOf(page: Document): string {
  const named = clean(page.querySelector('meta[property="og:title"]')?.getAttribute('content') || page.title)
  const headings = [...page.querySelectorAll('h1')].map((h) => withoutGaps(clean(h.textContent ?? ''))).filter(hasHanzi)
  const heading = headings.find((h) => withoutGaps(named).includes(h)) ?? (headings.length === 1 ? headings[0] : undefined)
  // Sites add their name: 我的家_某某网
  return heading ?? withoutGaps(named.split(/\s*[_|]\s*|\s+[-–—]\s+/)[0])
}

/** The article of a page that was fetched; null if there is no Chinese text. The page is only read: nothing in it runs, loads or is shown. */
export function readPage({ url, html }: FetchedPage): { title: string; text: string; source: string } | null {
  const page = new DOMParser().parseFromString(html, 'text/html')
  page.querySelectorAll('rt,rp').forEach((e) => e.remove())
  const title = titleOf(page).slice(0, 200)
  const site = clean(page.querySelector('meta[property="og:site_name"]')?.getAttribute('content') ?? '')
  page.body.querySelectorAll(DROP).forEach((e) => e.remove())
  const half = countHanzi(page.body.textContent ?? '') / 2
  for (const e of page.body.querySelectorAll('[class],[id]')) {
    if (AROUND.test(`${e.getAttribute('class') ?? ''} ${e.id}`) && countHanzi(e.textContent ?? '') < half) e.remove()
  }
  const lines = linesOf(mainOf(page.body)).filter((l) => !l || (/\p{L}/u.test(l) && !ABOUT.test(l)))
  if (lines[0] === title) lines.shift()
  if (!lines.some(hasHanzi)) return null
  // Empty lines keep a text and its translation together; otherwise each line is a paragraph
  const translated = lines.some((l) => l && isTranslation(l))
  return { title, text: lines.filter((l) => l || translated).join('\n').trim(), source: (site || new URL(url).hostname.replace(/^www\./, '')).slice(0, 300) }
}
