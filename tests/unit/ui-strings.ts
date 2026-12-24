import { readdirSync, readFileSync } from 'node:fs'
import ts from 'typescript'

/** Learning content and the dictionaries themselves are not interface text. */
const SKIP = /vocab-data|transcripts|dictionary\.ts|[\\/]i18n[\\/]/
const VIETNAMESE = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i
/** In scenarios.ts only these fields are interface text; the rest is learning content. */
const SCENARIO_FIELDS = ['title', 'context', 'role']

export type UiString = { file: string; text: string; template: boolean }

/** Every string the interface may show, found by reading the source. In templates each ${…} becomes the character 7. */
export function uiStrings(): UiString[] {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .map((f) => `src/${f.replaceAll('\\', '/')}`).filter((f) => /\.tsx?$/.test(f) && !SKIP.test(f))
  return files.flatMap((file) => {
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
    const found: UiString[] = []
    const add = (raw: string, template = false) => {
      const text = raw.trim()
      if (/\p{L}/u.test(text)) found.push({ file, text, template })
    }
    const visit = (n: ts.Node) => {
      if (ts.isJsxText(n)) add(jsxText(n.text))
      else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
        const p = n.parent
        const shown = ts.isPropertyAssignment(p) ? p.name.getText() === 'label'
          : ts.isJsxAttribute(p) && /^(title|label|aria-label|placeholder|alt)$/.test(p.name.getText())
        const wanted = file !== 'src/scenarios.ts' || (ts.isPropertyAssignment(p) && SCENARIO_FIELDS.includes(p.name.getText()))
        if (wanted && (shown || VIETNAMESE.test(n.text))) add(n.text)
      } else if (ts.isTemplateExpression(n)) {
        const fixed = n.head.text + n.templateSpans.map((s) => s.literal.text).join('')
        if (VIETNAMESE.test(fixed)) add(n.head.text + n.templateSpans.map((s) => '7' + s.literal.text).join(''), true)
      }
      ts.forEachChild(n, visit)
    }
    visit(source)
    return found
  })
}

/** The same whitespace rules JSX applies to text. */
function jsxText(raw: string) {
  const lines = raw.split(/\r?\n/)
  return lines.map((l, i) => {
    if (i) l = l.trimStart()
    return i < lines.length - 1 ? l.trimEnd() : l
  }).filter(Boolean).join(' ')
}
