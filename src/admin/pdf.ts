import type { PDFWorker } from 'pdfjs-dist'
import { readArticle } from './article-text'
import { textOfPdf, type PdfPage } from './pdf-text'

export const MOST_PAGES = 50

type Read = { title: string; text: string; pinyin: number; /** Pages without text, if others have some. */ empty: number[] } | { problem: string }

/** Started once for all files: each one would load more than a megabyte of code again. */
let worker: PDFWorker | undefined

/** The title and the text of a PDF, or why there is none. Fails when pdf.js itself cannot be loaded. */
export async function readPdf(name: string, bytes: Uint8Array): Promise<Read> {
  // The build for older browsers: the other one needs functions that are only a few months old
  const [pdfjs, code] = await Promise.all([import('pdfjs-dist/legacy/build/pdf.mjs'), import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')])
  pdfjs.GlobalWorkerOptions.workerSrc = code.default
  const verbosity = pdfjs.VerbosityLevel.ERRORS
  worker ??= new pdfjs.PDFWorker({ verbosity })
  // Older Chinese files only name their character map; a plugin in vite.config.ts serves these
  const loading = pdfjs.getDocument({ worker, data: bytes, cMapUrl: '/cmaps/', cMapPacked: true, disableFontFace: true, useSystemFonts: true, verbosity })
  try {
    const file = await loading.promise
    if (file.numPages > MOST_PAGES) return { problem: `File PDF có ${file.numPages} trang, tối đa ${MOST_PAGES}. Hãy tách thành nhiều file.` }
    const pages: PdfPage[] = []
    for (let i = 1; i <= file.numPages; i++) {
      const { items, styles } = await (await file.getPage(i)).getTextContent()
      pages.push({ pieces: items.filter((item) => 'str' in item), vertical: new Set(Object.keys(styles).filter((font) => styles[font].vertical)) })
    }
    const { text, heading, pinyin, empty, garbled } = textOfPdf(pages)
    if (!text) return { problem: 'File PDF này không có chữ, có lẽ là bản scan hoặc ảnh chụp. Trang này không đọc được chữ trong ảnh.' }
    if (garbled) return { problem: 'File PDF này không cho biết hình nào là chữ nào nên không đọc được. Hãy dùng file gốc hoặc chép nội dung sang file Word.' }
    return { ...readArticle(name, text, heading), pinyin, empty }
  } catch (e) {
    if (e instanceof Error && e.name === 'PasswordException') return { problem: 'File PDF này có mật khẩu. Hãy bỏ mật khẩu rồi chọn lại.' }
    return { problem: 'Không đọc được file PDF này.' }
  } finally {
    void loading.destroy()
  }
}
