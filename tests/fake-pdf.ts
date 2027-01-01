import { deflateSync } from 'node:zlib'

/** Text at a place, counted in points from the bottom left corner of a page of 595 × 842. */
export type Piece = {
  x: number; y: number; text: string; size?: number
  /**
   * gbk and ucs2 name a character map of Adobe instead of bringing one, as older Chinese PDFs do; down writes from top to bottom.
   * own brings a table of its own, as Word and browsers do, and so does latin with narrower letters. In lost nobody can tell the characters.
   */
  font?: 'gbk' | 'ucs2' | 'down' | 'own' | 'latin' | 'lost'
}

const gbk = new TextDecoder('gbk')
const GBK = new Map<string, string>()
for (let a = 0x81; a < 0xff; a++) {
  for (let b = 0x40; b < 0xff; b++) GBK.set(gbk.decode(new Uint8Array([a, b])), a.toString(16) + b.toString(16))
}
const hex = (n: number, length: number) => n.toString(16).padStart(length, '0')
const utf16 = (text: string) => text.split('').map((c) => hex(c.charCodeAt(0), 4)).join('')
const FONTS: Record<NonNullable<Piece['font']>, { encoding: string; codes: (text: string) => string }> = {
  gbk: { encoding: 'GBK-EUC-H', codes: (text) => [...text].map((c) => GBK.get(c) ?? hex(c.charCodeAt(0), 2)).join('') },
  ucs2: { encoding: 'UniGB-UCS2-H', codes: utf16 },
  down: { encoding: 'UniGB-UCS2-V', codes: utf16 },
  own: { encoding: 'Identity-H', codes: utf16 },
  latin: { encoding: 'Identity-H', codes: utf16 },
  lost: { encoding: 'Identity-H', codes: (text) => text.split('').map((_, i) => hex(0xe000 + i, 4)).join('') },
}

/** A PDF with these pages; an empty one holds a picture, as from a scanner. locked: it needs a password. */
export function makePdf(pages: Piece[][], { locked = false, rotate = 0 } = {}): Uint8Array<ArrayBuffer> {
  const objects: (string | Buffer)[] = []
  const add = (body: string | Buffer) => objects.push(body)
  const stream = (data: Buffer | string, dict = '') => {
    const packed = deflateSync(data)
    return Buffer.concat([Buffer.from(`<< ${dict} /Filter /FlateDecode /Length ${packed.length} >>\nstream\n`), packed, Buffer.from('\nendstream')])
  }
  add('<< /Type /Catalog /Pages 2 0 R >>')
  add('') // the pages, filled in below
  const ranges = Array.from({ length: 256 }, (_, i) => `<${hex(i, 2)}00> <${hex(i, 2)}ff> <${hex(i, 2)}00>`)
  const blocks = [0, 100, 200].map((i) => ranges.slice(i, i + 100)).map((r) => `${r.length} beginbfrange\n${r.join('\n')}\nendbfrange`)
  const table = add(stream(`/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /Own def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <ffff>\nendcodespacerange\n${blocks.join('\n')}\nendcmap\nend\nend`))
  const fonts = Object.entries(FONTS).map(([name, { encoding }]) => {
    const order = encoding === 'Identity-H' ? 'Identity' : 'GB1'
    const about = add('<< /Type /FontDescriptor /FontName /STSong-Light /Flags 4 /FontBBox [0 -200 1000 900] /ItalicAngle 0 /Ascent 880 /Descent -120 /CapHeight 700 /StemV 80 >>')
    const inner = add(`<< /Type /Font /Subtype /CIDFontType0 /BaseFont /STSong-Light /CIDSystemInfo << /Registry (Adobe) /Ordering (${order}) /Supplement 0 >> /DW ${name === 'latin' ? 500 : 1000} /FontDescriptor ${about} 0 R >>`)
    const font = add(`<< /Type /Font /Subtype /Type0 /BaseFont /STSong-Light /Encoding /${encoding} /DescendantFonts [${inner} 0 R] ${name === 'own' || name === 'latin' ? `/ToUnicode ${table} 0 R` : ''} >>`)
    return `/${name} ${font} 0 R`
  })
  const picture = add(stream(Buffer.alloc(64 * 64, 200), '/Type /XObject /Subtype /Image /Width 64 /Height 64 /ColorSpace /DeviceGray /BitsPerComponent 8'))
  const kids = pages.map((pieces) => {
    const content = add(stream(pieces.length
      ? pieces.map(({ x, y, text, size = 12, font = 'own' }) => `BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm <${FONTS[font].codes(text)}> Tj ET`).join('\n')
      : 'q 500 0 0 700 40 60 cm /picture Do Q'))
    return add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Rotate ${rotate} /Contents ${content} 0 R /Resources << /Font << ${fonts.join(' ')} >> /XObject << /picture ${picture} 0 R >> >> >>`)
  })
  objects[1] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] >>`
  const lock = locked ? `/Encrypt ${add(`<< /Filter /Standard /V 2 /R 3 /Length 128 /P -44 /O <${'5a'.repeat(32)}> /U <${'a5'.repeat(32)}> >>`)} 0 R` : ''

  const parts = [Buffer.from('%PDF-1.5\n')]
  let size = parts[0].length
  const places = objects.map((body, i) => {
    const part = Buffer.concat([Buffer.from(`${i + 1} 0 obj\n`), Buffer.from(body), Buffer.from('\nendobj\n')])
    parts.push(part)
    size += part.length
    return `${String(size - part.length).padStart(10, '0')} 00000 n \n`
  })
  const count = objects.length + 1
  parts.push(Buffer.from(`xref\n0 ${count}\n0000000000 65535 f \n${places.join('')}trailer\n<< /Size ${count} /Root 1 0 R /ID [<00> <00>] ${lock} >>\nstartxref\n${size}\n%%EOF`))
  return new Uint8Array(Buffer.concat(parts))
}
