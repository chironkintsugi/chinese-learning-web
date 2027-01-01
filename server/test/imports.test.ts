import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { Article, ArticlePage, ImportPage, LogPage, SameTexts, textKey, UndoneImport, type Role, type SaveArticle } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password, result } from './browser.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

let server: TestApp
let db: PrismaService
let google: FakeGoogle
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
  db = server.app.get(PrismaService)
})
const empty = async () => {
  await db.article.deleteMany()
  await db.import.deleteMany()
}
afterAll(async () => {
  await empty()
  await server?.close()
  await google?.close()
})
beforeEach(async () => {
  await empty()
  await db.auditEntry.deleteMany()
  await db.user.deleteMany()
})

const sentence = (hanzi: string) => ({ hanzi, pinyin: [...textKey([{ hanzi }])].map(() => 'a'), vi: '' })
const EMPTY: SaveArticle = { version: 0, title: '', sentences: [], topics: null, level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null }
const WHOLE: Partial<SaveArticle> = { title: '足球', topics: { main: 'food', more: [] }, level: 1, source: 'SCHINESE', rights: 'own' }

const person = async (role: Role, name = 'an') => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role, first: name } })
  const put = (id: string, change: Partial<SaveArticle> = {}) => b.send('PUT', `/admin/articles/${id}`, { ...EMPTY, ...change })
  /** The answer to a request that has to work. */
  const ask = async (method: string, path: string, body?: unknown) => {
    const res = await b.send(method, path, body)
    expect(result(res), `${method} ${path}`).toEqual([200])
    return JSON.parse(res.text)
  }
  return {
    ...b, put, ask,
    /** Uploads articles with these texts; answers the id of the upload and theirs. */
    upload: async (texts: string[], id = randomUUID(), change: Partial<SaveArticle> = {}) => {
      const ids = texts.map(() => randomUUID())
      for (const [i, t] of texts.entries()) expect(result(await put(ids[i], { title: `第${i}`, ...change, sentences: [sentence(t)], import: { id, name: 'a.csv' } }))).toEqual([200])
      return { id, ids }
    },
    imports: async (query = '') => ImportPage.parse(await ask('GET', `/admin/imports${query}`)),
    compare: async (...texts: string[]) => SameTexts.parse(await ask('POST', '/admin/imports/compare', { texts })).items,
    undo: async (id: string) => UndoneImport.parse(await ask('DELETE', `/admin/imports/${id}`)),
    articles: async (query = '') => ArticlePage.parse(await ask('GET', `/admin/articles${query}`)).items.map((a) => a.id),
    log: async () => LogPage.parse(await ask('GET', '/admin/log')).items.map((e) => [e.action, e.subject?.first ?? null, e.detail]),
  }
}

describe('uploading', () => {
  it('keeps together what came together, with one line in the log', async () => {
    const [an, minh] = [await person('admin'), await person('editor', 'minh')]
    const { id, ids } = await minh.upload(['一一。', '二二。', '三三。'])
    await minh.put(randomUUID(), { title: '别的' })
    expect((await minh.articles(`?import=${id}`)).sort()).toEqual([...ids].sort())
    expect(await minh.articles(`?import=${randomUUID()}`)).toEqual([])
    expect((await an.imports()).items).toMatchObject([{ id, name: 'a.csv', author: { first: 'minh' }, articles: 3, untouched: 3 }])
    expect((await an.log()).filter(([action]) => action === 'import.added')).toEqual([['import.added', null, { import: id }]])
    expect(await an.log()).toHaveLength(2)
  })

  it('goes through with 200 articles that arrive several at once', async () => {
    const an = await person('admin')
    const upload = { id: randomUUID(), name: 'a.csv' }
    const ids = Array.from({ length: 200 }, () => randomUUID())
    const rest = [...ids]
    const work = async () => {
      for (let id = rest.pop(); id; id = rest.pop()) expect(result(await an.put(id, { title: id.slice(0, 8), sentences: [sentence('你好。')], import: upload }))).toEqual([200])
    }
    await Promise.all(Array.from({ length: 8 }, work))
    expect((await an.imports()).items).toMatchObject([{ articles: 200, untouched: 200 }])
    expect(await an.log()).toHaveLength(1)
    expect(await an.undo(upload.id)).toEqual({ deleted: 200, kept: 0 })
  }, 60_000)

  it('sending an article again neither doubles nor changes it', async () => {
    const an = await person('editor')
    const [id, upload] = [randomUUID(), { id: randomUUID(), name: 'a.csv' }]
    const body = { title: '一', sentences: [sentence('一一。')], import: upload }
    const first = Article.parse(JSON.parse((await an.put(id, body)).text))
    expect(Article.parse(JSON.parse((await an.put(id, body)).text))).toEqual(first)
    expect((await an.imports()).items).toMatchObject([{ articles: 1, untouched: 1 }])
    // Writing on in the editor does not take it out of the upload
    await an.put(id, { title: '二', version: 1 })
    expect((await an.imports()).items).toMatchObject([{ articles: 1, untouched: 0 }])
  })

  it('a broken article leaves nothing behind, and nobody adds to the upload of somebody else', async () => {
    const [an, minh] = [await person('admin'), await person('editor', 'minh')]
    const upload = { id: randomUUID(), name: 'a.csv' }
    expect(result(await minh.put(randomUUID(), { sentences: [{ hanzi: '好', pinyin: [], vi: '' }], import: upload }))).toEqual([400, 'invalid_input'])
    expect(result(await minh.put(randomUUID(), { import: { id: 'x', name: '' } } as object))).toEqual([400, 'invalid_input'])
    expect(await db.import.count()).toBe(0)
    await minh.upload(['一一。'], upload.id)
    expect(result(await an.put(randomUUID(), { import: upload }))).toEqual([403, 'not_author'])
    expect(await db.article.count()).toBe(1)
  })
})

describe('texts that exist already', () => {
  it('are found whatever stands between the characters, also after a change', async () => {
    const an = await person('editor')
    const id = randomUUID()
    await an.put(id, { title: '你好', sentences: [sentence('你好！'), sentence('我是A。')] })
    await an.put(randomUUID(), { title: '后来的', sentences: [sentence('你好我是')] })
    await an.put(randomUUID(), { title: '空的' })
    expect(await an.compare('没有', textKey([{ hanzi: '你好， 我 是' }]), '你好')).toEqual([null, { id, title: '你好' }, null])
    await an.put(id, { title: '你好', sentences: [sentence('再见。')], version: 1 })
    expect(await an.compare('再见', '你好我是')).toMatchObject([{ id }, { title: '后来的' }])
    for (const texts of [[], [''], Array(201).fill('好'), ['a\u0000'], 'x']) expect(result(await an.send('POST', '/admin/imports/compare', { texts }))).toEqual([400, 'invalid_input'])
  })

  it('are found as well in articles from before the migration', async () => {
    const an = await person('editor')
    const strange = '𠮷野家、二〇二六年：“人们”说㐂……OK！ Chữ é'
    await an.put(randomUUID(), { sentences: [{ ...sentence(strange), pinyin: [...strange.matchAll(/\p{Script=Han}/gu)].map(() => 'a') }, sentence('你好！')] })
    await an.put(randomUUID(), { title: '空的' })
    const hashes = () => db.article.findMany({ orderBy: { id: 'asc' }, select: { id: true, textHash: true } })
    const before = await hashes()
    expect(before.map((a) => a.textHash?.length ?? null).sort()).toEqual([64, null])
    await db.article.updateMany({ data: { textHash: null } })
    const sql = readFileSync('prisma/migrations/20270101090000_imports/migration.sql', 'utf8')
    await db.$executeRawUnsafe(sql.slice(sql.indexOf('UPDATE "articles"')))
    expect(await hashes()).toEqual(before)
  })
})

describe('undoing', () => {
  it('deletes what nobody has worked on and keeps the rest', async () => {
    const [an, minh] = [await person('admin'), await person('editor', 'minh')]
    const { id, ids: [changed, submitted, published, plain, back] } = await minh.upload(['一。', '二。', '三。', '四。', '五。'], undefined, WHOLE)
    const other = await minh.upload(['六。'])
    await minh.put(changed, { ...WHOLE, title: '新', sentences: [sentence('一。')], version: 1 })
    for (const a of [submitted, back]) await minh.ask('POST', `/admin/articles/${a}/submit`, { version: 1 })
    await minh.ask('DELETE', `/admin/articles/${back}/submit`)
    await an.ask('POST', `/admin/articles/${published}/publish`, { version: 1 })
    expect((await minh.imports()).items.find((i) => i.id === id)).toMatchObject({ articles: 5, untouched: 2 })

    expect(await an.undo(id)).toEqual({ deleted: 2, kept: 3 })
    expect((await minh.articles()).sort()).toEqual([changed, submitted, published, ...other.ids].sort())
    expect((await minh.articles()).includes(plain)).toBe(false)
    expect((await an.log())[0]).toEqual(['import.undone', 'minh', { import: id, articles: 2 }])
    // Again, as after an answer that got lost
    const lines = (await an.log()).length
    expect(await an.undo(id)).toEqual({ deleted: 0, kept: 3 })
    expect(await an.log()).toHaveLength(lines)
    expect(await minh.undo(other.id)).toEqual({ deleted: 1, kept: 0 })
    expect(result(await minh.send('DELETE', `/admin/imports/${other.id}`))).toEqual([404, 'no_import'])
  })

  it('is for whoever uploaded it and for admins', async () => {
    const [an, minh, lan] = [await person('admin'), await person('editor', 'minh'), await person('editor', 'lan')]
    const { id } = await minh.upload(['一。'])
    expect(result(await lan.send('DELETE', `/admin/imports/${id}`))).toEqual([403, 'not_author'])
    // The articles stay when that account is deleted, and so does the upload, without a name
    expect(result(await minh.send('DELETE', '/me', { password }))).toEqual([204])
    expect((await an.imports()).items).toMatchObject([{ id, author: null, articles: 1 }])
    expect(result(await lan.send('DELETE', `/admin/imports/${id}`))).toEqual([403, 'not_author'])
    expect(await an.undo(id)).toEqual({ deleted: 1, kept: 0 })
  })

  it('does not take away what somebody saves at the same moment', async () => {
    const an = await person('admin')
    for (let i = 0; i < 5; i++) {
      const { id, ids: [a] } = await an.upload(['一。'])
      const [saved, undone] = await Promise.all([an.put(a, { title: '新', version: 1 }), an.undo(id)])
      if (saved.status === 200) expect(undone).toEqual({ deleted: 0, kept: 1 })
      else expect([result(saved), undone]).toEqual([[404, 'no_article'], { deleted: 1, kept: 0 }])
    }
  })
})

it('the list of uploads comes in parts, the newest first, without those of which nothing is left', async () => {
  const an = await person('admin')
  const ids: string[] = []
  for (const text of ['一。', '二。', '三。', '四。']) ids.push((await an.upload([text])).id)
  await db.article.deleteMany({ where: { importId: ids[3] } })
  await db.import.updateMany({ where: { id: { in: ids.slice(0, 2) } }, data: { createdAt: new Date('2026-01-01T00:00:00.123Z') } })
  const first = await an.imports('?limit=2')
  const second = await an.imports(`?limit=2&cursor=${first.nextCursor}`)
  expect([...first.items, ...second.items].map((i) => i.id)).toEqual([ids[2], ...ids.slice(0, 2).sort().reverse()])
  expect(second.nextCursor).toBeNull()
  expect(result(await an.send('GET', '/admin/imports?cursor=x'))).toEqual([400, 'invalid_input'])
})
