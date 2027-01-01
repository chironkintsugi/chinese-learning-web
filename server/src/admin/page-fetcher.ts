import { lookup, type LookupAddress } from 'node:dns'
import { request as requestHttp, type IncomingMessage } from 'node:http'
import { request as requestHttps } from 'node:https'
import { isIP, type LookupFunction } from 'node:net'
import { pipeline } from 'node:stream/promises'
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib'
import { Injectable } from '@nestjs/common'
import { PageLink, type FetchedPage } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import { isPublicAddress } from '../common/public-address.js'

const MOST_REDIRECTS = 5
/** Says nothing about this app or its owner. */
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible)', Accept: 'text/html,application/xhtml+xml', 'Accept-Language': 'zh-CN,zh;q=0.9', 'Accept-Encoding': 'gzip, br' }
const UNPACK: Record<string, typeof createGunzip | typeof createInflate | typeof createBrotliDecompress> = { gzip: createGunzip, 'x-gzip': createGunzip, deflate: createInflate, br: createBrotliDecompress }

const failure = {
  address: () => new AppError(422, 'page_address', 'This address is not a page on the public internet'),
  unreachable: () => new AppError(422, 'page_unreachable', 'The page could not be reached'),
  refused: () => new AppError(422, 'page_refused', 'The site does not hand out this page'),
  notHtml: () => new AppError(422, 'page_not_html', 'This is no HTML page'),
  tooLarge: () => new AppError(422, 'page_too_large', 'The page is too large'),
}

/**
 * Fetches pages from other sites. Somebody could use it to reach what only this computer can reach, so each address is
 * checked after the name was looked up, and exactly that address is used: a name that answers differently a second time
 * changes nothing.
 */
@Injectable()
export class PageFetcher {
  /** Tests change these: their pages are on this computer, where they must not be found otherwise. */
  isAllowed = isPublicAddress
  lookUp: (host: string, done: (e: Error | null, all: LookupAddress[]) => void) => void = (host, done) => lookup(host, { all: true }, done)
  timeout = 10_000
  largest = 2_000_000

  async fetch(link: string): Promise<FetchedPage> {
    const signal = AbortSignal.timeout(this.timeout) // for all redirects together
    try {
      let url = new URL(link)
      for (let i = 0; i <= MOST_REDIRECTS; i++) {
        const res = await this.open(url, signal)
        const status = res.statusCode ?? 0
        const to = res.headers.location
        if (status >= 300 && status < 400 && to) {
          res.destroy()
          url = new URL(to, url)
          continue
        }
        if (status !== 200) {
          res.destroy()
          throw failure.refused()
        }
        url.hash = ''
        // A longer one could not be saved as the source
        return { url: PageLink.safeParse({ url: url.href }).success ? url.href : link, html: await this.read(res, signal) }
      }
      throw failure.refused()
    } catch (e) {
      // Everything else is trouble of the other site or the network: no such name, no answer, a broken certificate
      throw e instanceof AppError ? e : failure.unreachable()
    }
  }

  private open(url: URL, signal: AbortSignal) {
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.username || url.password) throw failure.address()
    const host = url.hostname.replace(/^\[|\]$/g, '')
    // For an address instead of a name nothing is looked up
    if (isIP(host) && !this.isAllowed(host)) throw failure.address()
    const look: LookupFunction = (name, options, done) => this.lookUp(name, (e, all) => {
      if (e) return done(e, [])
      if (!all.length || !all.every(({ address }) => this.isAllowed(address))) return done(failure.address(), [])
      if (options.all) done(null, all)
      else done(null, all[0].address, all[0].family)
    })
    return new Promise<IncomingMessage>((resolve, reject) => {
      const request = url.protocol === 'https:' ? requestHttps : requestHttp
      // agent: false makes a connection of its own, so that none is used again that was made for another name
      request({ protocol: url.protocol, hostname: host, port: url.port, path: url.pathname + url.search, headers: HEADERS, lookup: look, agent: false, signal }, resolve).on('error', reject).end()
    })
  }

  private async read(res: IncomingMessage, signal: AbortSignal) {
    const type = res.headers['content-type'] ?? ''
    const packed = (res.headers['content-encoding'] ?? '').trim().toLowerCase()
    const unpack = UNPACK[packed]
    const problem = !/^\s*(text\/html|application\/xhtml\+xml)\s*(;|$)/i.test(type) || (packed && packed !== 'identity' && !unpack) ? failure.notHtml()
      : Number(res.headers['content-length']) > this.largest ? failure.tooLarge() : null
    if (problem) {
      res.destroy()
      throw problem
    }
    const parts: Buffer[] = []
    let size = 0
    // Counts what comes out: a small answer can unpack to a huge one
    const collect = async (source: AsyncIterable<Buffer>) => {
      for await (const part of source) {
        size += part.length
        if (size > this.largest) throw failure.tooLarge()
        parts.push(part)
      }
    }
    try {
      await (unpack ? pipeline(res, unpack(), collect, { signal }) : pipeline(res, collect, { signal }))
    } catch (e) {
      // Stopping in the middle can make the unpacking fail first
      throw size > this.largest ? failure.tooLarge() : e
    }
    return decodeHtml(Buffer.concat(parts), type)
  }
}

/** The text of a page. Many Chinese ones are not in UTF-8, and say so in the answer or at their beginning. */
export function decodeHtml(bytes: Uint8Array, type: string): string {
  const head = new TextDecoder('latin1').decode(bytes.subarray(0, 2048))
  const mark = bytes[0] === 0xff && bytes[1] === 0xfe ? 'utf-16le' : bytes[0] === 0xfe && bytes[1] === 0xff ? 'utf-16be' : undefined
  const names = [mark, /charset\s*=\s*["']?([\w-]+)/i.exec(type)?.[1], /<meta[^>]{0,300}charset\s*=\s*["']?\s*([\w-]+)/i.exec(head)?.[1]]
    // What servers say when nobody has told them; it has no Chinese characters
    .filter((name) => !/^(iso-8859-1|latin-?1|windows-1252|us-ascii)$/i.test(name ?? ''))
  for (const name of [...names, 'utf-8', 'gb18030']) {
    try {
      if (name) return new TextDecoder(name, { fatal: true }).decode(bytes)
    } catch {
      // Unknown, or not what the page is written in
    }
  }
  return new TextDecoder(names.find((n) => n && known(n)) ?? 'utf-8').decode(bytes)
}
function known(name: string) {
  try {
    return !!new TextDecoder(name)
  } catch {
    return false
  }
}
