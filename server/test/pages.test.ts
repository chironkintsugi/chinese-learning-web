import { createServer, type IncomingHttpHeaders, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { gzipSync } from 'node:zlib'
import { FetchedPage, type Role } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { PageFetcher } from '../src/admin/page-fetcher.js'
import { isPublicAddress } from '../src/common/public-address.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, result } from './browser.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

const HTML = '<title>我的家</title><p>我家有四口人。</p>'
const GBK = Buffer.from('<meta charset="gb2312"><p>\xc4\xe3\xba\xc3</p>', 'latin1')

/** Another site, on this computer. */
const answers: Record<string, (res: ServerResponse) => void> = {
  '/page?a=1': (res) => res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(HTML),
  '/gbk': (res) => res.writeHead(200, { 'content-type': 'text/html' }).end(GBK),
  '/gbk-named': (res) => res.writeHead(200, { 'content-type': 'text/html; charset=GBK' }).end(GBK.subarray(23)),
  '/gbk-wrong': (res) => res.writeHead(200, { 'content-type': 'text/html; charset=ISO-8859-1' }).end(GBK),
  '/packed': (res) => res.writeHead(200, { 'content-type': 'text/html', 'content-encoding': 'gzip' }).end(gzipSync(HTML)),
  '/bomb': (res) => res.writeHead(200, { 'content-type': 'text/html', 'content-encoding': 'gzip' }).end(gzipSync(Buffer.alloc(50_000_000))),
  '/long': (res) => res.writeHead(200, { 'content-type': 'text/html', 'content-length': '3000000' }).write('x'),
  '/endless': (res) => {
    res.writeHead(200, { 'content-type': 'text/html' })
    const more = () => { while (!res.destroyed && res.write(Buffer.alloc(65_536, 'x'))); }
    res.on('drain', more)
    more()
  },
  '/file.pdf': (res) => res.writeHead(200, { 'content-type': 'application/pdf' }).end('%PDF'),
  '/untyped': (res) => res.writeHead(200).end(HTML),
  '/gone': (res) => res.writeHead(404, { 'content-type': 'text/html' }).end(HTML),
  '/silent': () => {},
  '/slow': (res) => res.writeHead(200, { 'content-type': 'text/html' }).write('x'),
  '/cut': (res) => { res.writeHead(200, { 'content-type': 'text/html', 'content-length': '100' }).write('x', () => res.destroy()) },
  '/moved': (res) => res.writeHead(302, { location: '/page?a=1' }).end(),
  '/circle': (res) => res.writeHead(302, { location: '/circle' }).end(),
}
const asked: { url: string; headers: IncomingHttpHeaders }[] = []
const site = createServer((req, res) => {
  asked.push({ url: req.url!, headers: req.headers })
  const to = req.url!.match(/^\/to\/(.+)$/)?.[1]
  if (to) return res.writeHead(301, { location: decodeURIComponent(to) }).end()
  return (answers[req.url!] ?? answers['/gone'])(res)
})

let server: TestApp
let db: PrismaService
let google: FakeGoogle
let pages: PageFetcher
let port: number
/** What names of sites stand for. */
let names: Record<string, string[]>
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
  db = server.app.get(PrismaService)
  pages = server.app.get(PageFetcher)
  await new Promise<void>((done) => site.listen(0, '127.0.0.1', done))
  port = (site.address() as AddressInfo).port
})
afterAll(async () => {
  site.closeAllConnections()
  site.close()
  await server?.close()
  await google?.close()
})
beforeEach(async () => {
  asked.length = 0
  names = { 'site.test': ['127.0.0.1'] }
  pages.isAllowed = (address) => address === '127.0.0.1' || isPublicAddress(address)
  pages.lookUp = (host, done) => (names[host] ? done(null, names[host].map((address) => ({ address, family: address.includes(':') ? 6 : 4 }))) : done(new Error('ENOTFOUND'), []))
  pages.timeout = 10_000
  await db.user.deleteMany()
})

const person = async (role: Role = 'editor', name = 'an') => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role } })
  const page = (url: string) => b.send('POST', '/admin/imports/page', { url })
  return {
    page,
    html: async (path: string) => {
      const res = await page(`http://site.test:${port}${path}`)
      expect(result(res), path).toEqual([200])
      return FetchedPage.parse(JSON.parse(res.text))
    },
    fails: async (path: string) => result(await page(`http://site.test:${port}${path}`))[1],
  }
}

describe('a page behind a link', () => {
  it('comes as text, whatever it is written in', async () => {
    const an = await person()
    expect(await an.html('/page?a=1#top')).toEqual({ url: `http://site.test:${port}/page?a=1`, html: HTML })
    expect((await an.html('/packed')).html).toBe(HTML)
    for (const path of ['/gbk', '/gbk-named', '/gbk-wrong']) expect((await an.html(path)).html, path).toContain('<p>你好</p>')
  })

  it('is found through redirects, and its last address counts', async () => {
    const an = await person()
    expect(await an.html('/moved')).toEqual({ url: `http://site.test:${port}/page?a=1`, html: HTML })
    expect(await an.fails('/circle')).toBe('page_refused')
    expect(asked.filter((a) => a.url === '/circle')).toHaveLength(6)
  })

  it('is asked for without a word about this app, its owner or who asks', async () => {
    await (await person()).html('/page?a=1')
    expect(asked).toHaveLength(1)
    expect(Object.keys(asked[0].headers).sort()).toEqual(['accept', 'accept-encoding', 'accept-language', 'connection', 'host', 'user-agent'])
    expect(JSON.stringify(asked[0].headers)).not.toMatch(/schinese|nest|example|localhost/i)
  })

  it('is refused when it is no HTML, too large or not there', async () => {
    const an = await person()
    const wrong = { '/file.pdf': 'page_not_html', '/untyped': 'page_not_html', '/long': 'page_too_large', '/endless': 'page_too_large', '/bomb': 'page_too_large', '/gone': 'page_refused', '/cut': 'page_unreachable' }
    for (const [path, code] of Object.entries(wrong)) expect([path, await an.fails(path)]).toEqual([path, code])
    expect(result(await an.page('http://nobody.test/'))).toEqual([422, 'page_unreachable'])
    expect(result(await an.page(`https://site.test:${port}/page`))).toEqual([422, 'page_unreachable'])
  })

  it('has to arrive in time, all of it', async () => {
    const an = await person()
    pages.timeout = 300
    expect(await an.fails('/silent')).toBe('page_unreachable')
    expect(await an.fails('/slow')).toBe('page_unreachable')
  })

  it('can be asked for 60 times an hour by each person', async () => {
    const [an, minh] = [await person(), await person('editor', 'minh')]
    for (let i = 0; i < 60; i++) expect(await an.fails('/gone')).toBe('page_refused')
    expect(result(await an.page(`http://site.test:${port}/gone`))).toEqual([429, 'too_many_requests'])
    expect(await minh.fails('/gone')).toBe('page_refused')
  })
})

describe('local addresses', () => {
  /** Different ways to write addresses of this computer and its network. */
  const LOCAL = [
    '127.0.0.1', '127.1', '2130706433', '0x7f000001', '0177.0.0.1', '0', '0.0.0.0', '127.0.0.1.', '１２７.0.0.1', '10.0.0.1', '172.16.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1',
    '[::1]', '[::]', '[::ffff:127.0.0.1]', '[::ffff:7f00:1]', '[::ffff:10.0.0.1]', '[64:ff9b::7f00:1]', '[fe80::1]', '[fd00::1]', '[2002:7f00:1::]',
  ]
  beforeEach(() => { pages.isAllowed = isPublicAddress })

  it('are refused however they are written', async () => {
    const an = await person()
    for (const host of LOCAL) expect([host, ...result(await an.page(`http://${host}:${port}/page?a=1`))]).toEqual([host, 422, 'page_address'])
    expect(asked).toEqual([])
  })

  it('are refused behind a name, also when it stands for a public one as well', async () => {
    const an = await person()
    Object.assign(names, { 'four.test': ['127.0.0.1'], 'six.test': ['::1'], 'mapped.test': ['::ffff:127.0.0.1'], 'net.test': ['192.168.1.1'], 'both.test': ['8.8.8.8', '127.0.0.1'], localhost: ['127.0.0.1'], 'nothing.test': [] })
    for (const host of Object.keys(names)) {
      for (const protocol of ['http', 'https']) expect([host, ...result(await an.page(`${protocol}://${host}:${port}/`))]).toEqual([host, 422, 'page_address'])
    }
    expect(asked).toEqual([])
  })

  it('are refused as the end of a redirect', async () => {
    const an = await person()
    pages.isAllowed = (address) => address === '127.0.0.1' // only the first site
    names['inside.test'] = ['10.0.0.1']
    for (const to of ['http://10.0.0.1/', 'http://[::1]/', 'http://169.254.169.254/latest/meta-data/', 'https://inside.test/', '//inside.test/', 'file:///etc/passwd', 'ftp://site.test/', `http://me:secret@site.test:${port}/page?a=1`]) {
      expect([to, await an.fails(`/to/${encodeURIComponent(to)}`)]).toEqual([to, 'page_address'])
    }
    expect(asked.every((a) => a.url.startsWith('/to/'))).toBe(true)
  })

  it('are not reached by a name that answers differently the second time', async () => {
    const an = await person()
    let n = 0
    pages.isAllowed = (address) => address === '127.0.0.1'
    pages.lookUp = (_, done) => done(null, [{ address: n++ ? '10.0.0.1' : '127.0.0.1', family: 4 }])
    expect((await an.html('/page?a=1')).html).toBe(HTML)
    expect(n).toBe(1)
  })
})

it('takes only links to pages', async () => {
  const an = await person()
  for (const url of ['', 'site.test', 'ftp://site.test/', 'file:///etc/passwd', 'javascript:alert(1)', 'data:text/html,x', `http://site.test/${'x'.repeat(1000)}`]) expect([url, ...result(await an.page(url))]).toEqual([url, 400, 'invalid_input'])
  expect(result(await an.page(`http://me:secret@site.test:${port}/page?a=1`))).toEqual([422, 'page_address'])
  expect(asked).toEqual([])
})
