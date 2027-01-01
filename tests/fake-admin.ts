import {
  AddMember, AiSettings, ArchiveArticle, ArticleVersion, BUILT_IN_LESSONS, canRestore, ChangeMember, ChangeTopic, ChangeWords, Classifier, CLASSIFIER, CompareTexts, Confirm, countHanzi, HideLesson, isUnapproved, keepsPlaces, LessonCard, LessonVersion, minutesOf, missingIn, missingInLesson, OrderTopics, PageLink, PublishArticle, ReturnArticle, SaveArticle, SaveLesson, shippedWords, sortArticle, standingAt, textKey, TOPICS, topicsByMachine, TranslateSentences, visibilityOf,
  type Action, type AiStatus, type ApprovedArticle, type ApprovedList, type Article, type ArticlePage, type DraftTranslations, type FetchedPage, type ImportItem, type ImportPage, type LessonList, type LessonSentences, type Library, type LogDetail, type LogEntry, type LogPage, type Member, type Reading, type ReadingItem, type ReadingPage, type ReadingTopics, type Role, type SameTexts, type StaffLesson, type Team, type TopicChange, type TopicChanges, type TopicSlug, type UndoneImport,
} from '@schinese/shared'

/** The admin area in memory, for tests of the web app. The real rules are tested in server/test/. */
export function fakeAdmin(idOf: (email: string) => string, password: (email: string) => string | null | undefined) {
  const team: Member[] = []
  /** Newest first. */
  const log: LogEntry[] = []
  const topics: TopicChanges = { topics: [], words: [], classifier: {} }
  /** The one saved last comes first. */
  const articles: Article[] = []
  /** Approved versions by article, newest first. */
  const approved = new Map<string, { from: string; article: Article }[]>()
  /** Uploads, the newest first, and the one that an article came with. */
  const imports: Pick<ImportItem, 'id' | 'name' | 'author' | 'createdAt'>[] = []
  const cameWith = new Map<string, string>()
  /** Pages of other sites by their link: where they are in the end and what is in them, or the code of a failure. */
  const pages = new Map<string, FetchedPage | string>()
  const lessons: StaffLesson[] = []
  /** What learners get, by lesson. */
  const published = new Map<string, { card: LessonCard } & LessonSentences>()
  const topic = (slug: TopicSlug) => {
    const found = topics.topics.find((t) => t.slug === slug)
    if (found) return found
    const added: TopicChange = { slug, nameVi: null, nameZh: null, emoji: null, color: null, hint: null, position: null, hidden: false, mergedInto: null }
    topics.topics.push(added)
    return added
  }
  /** What learners can read now. */
  const readings = (): Reading[] => articles.map((a) => standingAt(a)).filter((a) => visibilityOf(a) === 'published').map((a) => {
    const { title, topics: of, level, sentences, source, sourceUrl } = approved.get(a.id)!.find((v) => v.article.version === a.liveVersion)!.article
    return {
      id: a.id, title, level: level!, sentences, source, sourceUrl, next: null, hanzi: sentences.reduce((n, s) => n + countHanzi(s.hanzi), 0), translated: sentences.every((s) => s.vi),
      topics: [of!.main, ...of!.more].map((slug) => {
        const { nameVi, nameZh, emoji, color } = { ...TOPICS.find((t) => t.slug === slug)!, ...Object.fromEntries(Object.entries(topic(slug)).filter(([, v]) => v !== null)) }
        return { slug, nameVi, nameZh, emoji, color }
      }),
    }
  })
  const itemOf = ({ sentences: _, source: _s, sourceUrl: _u, next: _n, ...item }: Reading): ReadingItem => item
  const roleOf = (email: string | null) => team.find((m) => m.email === email)?.role ?? null
  const admin = {
    team, log, topics, topic, roleOf, articles, lessons, imports, pages,
    /** Off, like on a server without a key, until a test turns it on. topic and translate say what it answers, or a code why not. */
    ai: {
      status: { enabled: false, budget: 2, auto: true, spent: 0, usedUp: false } as AiStatus,
      topic: null as TopicSlug | null | { code: string },
      translate: ((hanzi) => `Dịch: ${[...hanzi].length}`) as (hanzi: string) => string | null | { code: string },
      /** Titles of the articles whose topic was asked for. */
      asked: [] as string[],
    },
    /** Whether the password was typed again a moment ago. */
    confirmed: false,
    join(email: string, role: Role, first = '', last = '') {
      const member = { id: idOf(email), email, first, last, role }
      team.push(member)
      return member
    },
    leave: (email: string) => { team.splice(team.findIndex((m) => m.email === email), 1) },
    note: (action: Action | 'something.new', actor: Member | null, subject: Member | null, detail: LogDetail = {}, at = new Date()) => {
      log.unshift({ id: log.length + 1, at: at.toISOString(), action, actor, subject, detail })
    },
    /** Saves an article as this person, who needs no role for it. */
    write(member: Member, id: string, body: Partial<SaveArticle>): Article {
      const { version: _, topics: chosen, import: upload, ...content } = SaveArticle.parse({
        version: 0, title: '', sentences: [], topics: null, level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null, ...body,
      })
      const at = articles.findIndex((a) => a.id === id)
      const before = at < 0 ? undefined : articles.splice(at, 1)[0]
      const now = new Date().toISOString()
      const same = before?.title === content.title && textKey(before.sentences) === textKey(content.sentences)
      const evidence = same ? before.evidence : sortArticle(content, topics)
      const machine = topicsByMachine(evidence)
      const editor = { id: member.id, first: member.first, last: member.last }
      const article: Article = {
        state: 'draft', note: null, liveVersion: null, next: null, archived: false, ...before, ...content, id, version: (before?.version ?? 0) + 1, evidence, topics: chosen ?? machine.topics, topicsBy: chosen ? 'person' : machine.by,
        author: before ? before.author : editor, editor, createdAt: before?.createdAt ?? now, updatedAt: now,
      }
      if (upload && !before) {
        if (!imports.some((i) => i.id === upload.id)) {
          imports.unshift({ ...upload, author: editor, createdAt: now })
          admin.note('import.added', member, null, { import: upload.id })
        }
        cameWith.set(id, upload.id)
      }
      articles.unshift(article)
      return article
    },
    /** Gives an article to learners as it is now, or at a time. */
    publish(id: string, at?: string) {
      const a = Object.assign(articles.find((a) => a.id === id)!, standingAt(articles.find((a) => a.id === id)!))
      const from = at ?? new Date().toISOString()
      approved.set(id, [{ from, article: { ...a } }, ...(approved.get(id) ?? []).filter((v) => v.article.version !== a.next?.version && v.article.version !== a.version)])
      return Object.assign(a, { state: 'draft', note: null, archived: false }, at ? { next: { version: a.version, at } } : { liveVersion: a.version, next: null })
    },
    /** What /api/articles answers to everybody who is signed in. */
    reading(path: string, query: URLSearchParams, read: (id: string) => boolean): [number, (object | string)?] {
      const all = readings()
      if (path === '/articles/topics') {
        const items = TOPICS.flatMap(({ slug }) => {
          const those = all.filter((r) => r.topics.some((t) => t.slug === slug))
          return those.length ? [{ ...those[0].topics.find((t) => t.slug === slug)!, count: those.length }] : []
        })
        return [200, { items } satisfies ReadingTopics]
      }
      if (path === '/articles') {
        const [topic, level, q, marked] = ['topic', 'level', 'q', 'read'].map((k) => query.get(k))
        const found = all.filter((r) => (!topic || r.topics.some((t) => t.slug === topic)) && (!level || r.level === Number(level)) && (!q || r.title.includes(q)) && (!marked || read(r.id) === (marked === 'yes'))).map(itemOf)
        const from = Number(query.get('cursor') ?? 0)
        return [200, { items: found.slice(from, from + 24), nextCursor: found.length > from + 24 ? String(from + 24) : null } satisfies ReadingPage]
      }
      const at = all.findIndex((r) => path === `/articles/${r.id}`)
      if (at < 0) return [404, 'no_reading']
      return [200, { ...all[at], next: all[at + 1] ? itemOf(all[at + 1]) : null } satisfies Reading]
    },
    /** The same for a lesson. */
    writeLesson(member: Member, id: string, body: Partial<SaveLesson>): StaffLesson {
      const { version: _, ...content } = SaveLesson.parse({
        version: 0, title: '', cover: '', emoji: '', category: null, youtubeId: '', sentences: [], level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null, ...body,
      })
      const at = lessons.findIndex((l) => l.id === id)
      const before = at < 0 ? undefined : lessons.splice(at, 1)[0]
      const now = new Date().toISOString()
      const editor = { id: member.id, first: member.first, last: member.last }
      const lesson: StaffLesson = {
        submittedVersion: null, publishedVersion: null, publishedAt: null, publishedHanzi: null, hidden: false, ...before, ...content, id, version: (before?.version ?? 0) + 1,
        author: before ? before.author : editor, editor, createdAt: before?.createdAt ?? now, updatedAt: now,
      }
      if (before?.submittedVersion) lesson.submittedVersion = lesson.version
      lessons.unshift(lesson)
      return lesson
    },
    /** Gives a lesson to learners as it is now. */
    publishLesson(id: string) {
      const lesson = lessons.find((l) => l.id === id)!
      const { version, sentences } = lesson
      published.set(id, { card: LessonCard.parse({ ...lesson, minutes: minutesOf(sentences), length: sentences.length }), version, sentences })
      return Object.assign(lesson, {
        submittedVersion: null, publishedVersion: version, publishedAt: lesson.publishedAt ?? new Date().toISOString(), publishedHanzi: sentences.map((s) => s.hanzi), hidden: false,
      })
    },
    /** What /api/lessons answers to everybody who is signed in. */
    library(path: string): [number, (object | string)?] {
      const visible = [...published].filter(([id]) => lessons.some((l) => l.id === id && !l.hidden))
      if (path === '/lessons') return [200, { items: visible.map(([id, { card, version }]) => ({ ...card, id, version })).reverse() } satisfies Library]
      const found = visible.find(([id]) => path === `/lessons/${id}`)?.[1]
      return found ? [200, { version: found.version, sentences: found.sentences } satisfies LessonSentences] : [404, 'no_lesson']
    },
    /** Status with a body, or with the code of an error. */
    answer(method: string, path: string, query: URLSearchParams, body: unknown, email: string | null): [number, (object | string)?] {
      if (!email) return [401, 'unauthorized']
      if (!roleOf(email)) return [404, 'not_found']
      if (method === 'GET' && path === '/topics') return [200, topics]
      const me = { ...team.find((m) => m.email === email)! }
      if (method === 'GET' && path === '/ai') return [200, admin.ai.status]
      if (method === 'PUT' && path === '/ai' && me.role === 'admin') return [200, Object.assign(admin.ai.status, AiSettings.parse(body), { usedUp: admin.ai.status.spent >= AiSettings.parse(body).budget })]
      if (method === 'POST' && path === '/ai/translate') {
        const all = TranslateSentences.parse(body).sentences.map((s) => (s.asked ? admin.ai.translate(s.hanzi) : null))
        const failed = all.find((a) => a !== null && typeof a === 'object')
        return failed ? [503, (failed as { code: string }).code] : [200, { items: all as (string | null)[] } satisfies DraftTranslations]
      }
      if (method === 'GET' && path === '/articles') {
        const show = query.get('show')
        const upload = query.get('import')
        const found = articles.filter((a) => (!upload || cameWith.get(a.id) === upload) && (show === 'mine' ? a.author?.id === me.id : show === 'waiting' ? a.state === 'waiting' : show !== 'topic' || !a.topics))
        const from = Number(query.get('cursor') ?? 0)
        const items = found.slice(from, from + 50).map(({ id, version, state, liveVersion, next, archived, title, topics, level, author, updatedAt, sentences }) =>
          ({ id, version, state, liveVersion, next, archived, title, topics, level, author, updatedAt, hanzi: sentences.reduce((n, s) => n + countHanzi(s.hanzi), 0) }))
        return [200, { items, nextCursor: found.length > from + 50 ? String(from + 50) : null } satisfies ArticlePage]
      }
      if (method === 'POST' && path === '/imports/compare') {
        const items = CompareTexts.parse(body).texts.map((t) => [...articles].reverse().find((a) => textKey(a.sentences) === t)).map((a) => (a ? { id: a.id, title: a.title } : null))
        return [200, { items } satisfies SameTexts]
      }
      if (method === 'POST' && path === '/imports/page') {
        const page = pages.get(PageLink.parse(body).url) ?? 'page_unreachable'
        return typeof page === 'string' ? [422, page] : [200, page]
      }
      if (path.startsWith('/imports')) {
        const of = (id: string) => articles.filter((a) => cameWith.get(a.id) === id)
        const untouched = (a: Article) => a.version === 1 && a.state === 'draft' && !approved.has(a.id)
        if (method === 'GET') {
          const items = imports.filter((i) => of(i.id).length).map((i) => ({ ...i, articles: of(i.id).length, untouched: of(i.id).filter(untouched).length }))
          return [200, { items, nextCursor: null } satisfies ImportPage]
        }
        const upload = imports.find((i) => path === `/imports/${i.id}`)
        if (!upload) return [404, 'no_import']
        if (me.role !== 'admin' && upload.author?.id !== me.id) return [403, 'not_author']
        const gone = of(upload.id).filter(untouched)
        for (const a of gone) articles.splice(articles.indexOf(a), 1)
        const kept = of(upload.id).length
        if (!kept) imports.splice(imports.indexOf(upload), 1)
        admin.note('import.undone', me, upload.author?.id === me.id ? null : team.find((m) => m.id === upload.author?.id) ?? null, { import: upload.id, articles: gone.length })
        return [200, { deleted: gone.length, kept } satisfies UndoneImport]
      }
      const [, , articleId, articleStep, number] = path.split('/')
      if (path.startsWith('/articles/') && articleStep) {
        const found = articles.find((a) => a.id === articleId)
        if (!found) return [404, 'no_article']
        const a = Object.assign(found, standingAt(found))
        const versions = approved.get(a.id) ?? []
        if (articleStep === 'versions') {
          if (!number) return [200, { items: versions.map(({ from, article }) => ({ version: article.version, title: article.title, visibleFrom: from })) } satisfies ApprovedList]
          const one = versions.find((v) => v.article.version === Number(number))?.article
          if (!one) return [404, 'no_version']
          const { title, sentences, source, sourceUrl, rights, level, topics } = one
          return [200, { title, sentences, source, sourceUrl, rights, level, topics } satisfies ApprovedArticle]
        }
        if (!['submit', 'topic'].includes(articleStep) && me.role !== 'admin') return [404, 'not_found']
        if (me.role !== 'admin' && a.author?.id !== me.id) return [403, 'not_author']
        const wrong = (version: number) => (version !== a.version ? 'article_changed' : missingIn(a).length ? 'article_incomplete' : null)
        if (articleStep === 'topic') {
          if (ArticleVersion.parse(body).version !== a.version) return [409, 'article_changed']
          if (a.topics) return [200, a]
          admin.ai.asked.push(a.title)
          const { topic } = admin.ai
          if (topic !== null && typeof topic === 'object') return [503, topic.code]
          const evidence = { ...a.evidence, ai: { main: topic } }
          const { topics, by } = topicsByMachine(evidence)
          return [200, Object.assign(a, { evidence, topics, topicsBy: by })]
        }
        if (articleStep === 'archive') {
          if (a.liveVersion === null) return [409, 'article_unpublished']
          a.archived = ArchiveArticle.parse(body).archived
        } else if (articleStep === 'return') {
          const { version, note } = ReturnArticle.parse(body)
          if (version !== a.version) return [409, 'article_changed']
          if (a.state !== 'waiting') return [409, 'article_not_waiting']
          Object.assign(a, { state: 'returned', note })
        } else if (method === 'DELETE') {
          if (articleStep === 'submit') a.state = 'draft'
          else if (a.next) {
            approved.set(a.id, versions.slice(1))
            a.next = null
          }
        } else if (articleStep === 'submit') {
          const problem = wrong(ArticleVersion.parse(body).version)
          if (problem) return [409, problem]
          if (isUnapproved(a)) Object.assign(a, { state: 'waiting', note: null })
        } else {
          const { version, at } = PublishArticle.parse(body)
          const problem = wrong(version)
          if (problem) return [409, problem]
          if (a.liveVersion !== version) admin.publish(a.id, at)
        }
        return [200, a]
      }
      if (path.startsWith('/articles/') && method !== 'DELETE') {
        const id = path.split('/')[2]
        const article = articles.find((a) => a.id === id)
        if (method === 'GET') return article ? [200, article] : [404, 'no_article']
        const next = SaveArticle.parse(body)
        if (article && me.role !== 'admin' && article.author?.id !== me.id) return [403, 'not_author']
        if (article ? article.version !== next.version : next.version) return article ? [409, 'article_changed'] : [404, 'no_article']
        if (article?.state === 'waiting' && me.role !== 'admin') return [409, 'article_waiting']
        return [200, admin.write(me, id, next)]
      }
      if (method === 'GET' && path === '/lessons') {
        const video = query.get('video')
        const found = lessons.filter((l) => (query.get('show') !== 'mine' || l.author?.id === me.id) && (query.get('show') !== 'waiting' || l.submittedVersion !== null) && (query.get('show') !== 'built-in' || l.id in BUILT_IN_LESSONS) && (!video || l.youtubeId === video))
        const from = Number(query.get('cursor') ?? 0)
        const items = found.slice(from, from + 50).map(({ id, title, cover, emoji, category, youtubeId, level, author, updatedAt, version, submittedVersion, publishedVersion, hidden, sentences }) =>
          ({ id, title, cover, emoji, category, youtubeId, level, author, updatedAt, version, submittedVersion, publishedVersion, hidden, length: sentences.length }))
        return [200, { items, nextCursor: found.length > from + 50 ? String(from + 50) : null } satisfies LessonList]
      }
      const [, , of, step] = path.split('/')
      if (path.startsWith('/lessons/') && step) {
        const lesson = lessons.find((l) => l.id === of)
        if (step !== 'submit' && me.role !== 'admin') return [404, 'not_found']
        if (!lesson) return [404, 'no_lesson']
        if (me.role !== 'admin' && lesson.author?.id !== me.id) return [403, 'not_author']
        if (step === 'hide') lesson.hidden = HideLesson.parse(body).hidden
        else if (method === 'DELETE') lesson.submittedVersion = null
        else {
          const { version } = LessonVersion.parse(body)
          if (version !== lesson.version) return [409, 'lesson_changed']
          if (missingInLesson(lesson).length) return [409, 'lesson_incomplete']
          if (step === 'publish') admin.publishLesson(lesson.id)
          else lesson.submittedVersion = version
        }
        return [200, lesson]
      }
      if (path.startsWith('/lessons/') && method !== 'DELETE') {
        const id = path.split('/')[2]
        const lesson = lessons.find((l) => l.id === id)
        if (method === 'GET') return lesson ? [200, lesson] : id in BUILT_IN_LESSONS ? [204] : [404, 'no_lesson']
        const next = SaveLesson.parse(body)
        if (lesson && me.role !== 'admin' && lesson.author?.id !== me.id) return [403, 'not_author']
        if (lesson ? lesson.version !== next.version : next.version) return lesson ? [409, 'lesson_changed'] : [404, 'no_lesson']
        if (lesson?.submittedVersion && me.role !== 'admin') return [409, 'lesson_waiting']
        const known = lesson?.publishedHanzi ?? BUILT_IN_LESSONS[id]
        if (known?.length && !keepsPlaces(known, next.sentences.map((s) => s.hanzi))) return [409, 'sentences_fixed']
        return [200, admin.writeLesson(me, id, next)]
      }
      if (me.role !== 'admin') return [404, 'not_found']
      if (path.startsWith('/lessons/')) {
        const at = lessons.findIndex((l) => path === `/lessons/${l.id}`)
        if (at < 0) return [404, 'no_lesson']
        if (!canRestore(lessons[at], BUILT_IN_LESSONS[lessons[at].id] ?? [])) return [409, 'lesson_published']
        lessons.splice(at, 1)
        return [204]
      }
      if (path.startsWith('/articles/')) {
        const at = articles.findIndex((a) => path === `/articles/${a.id}`)
        if (at < 0) return [404, 'no_article']
        if (visibilityOf(standingAt(articles[at])) === 'published') return [409, 'article_published']
        articles.splice(at, 1)
        return [204]
      }
      if (method === 'POST' && path === '/confirm') {
        const right = password(email)
        if (!right) return [403, 'password_missing']
        admin.confirmed = Confirm.parse(body).password === right
        return admin.confirmed ? [204] : [400, 'wrong_password']
      }
      if (method === 'GET' && path === '/team') return [200, { items: [...team].sort((a, b) => (a.role + a.email < b.role + b.email ? -1 : 1)) } satisfies Team]
      if (method === 'GET' && path === '/log') {
        const older = log.filter((e) => e.id < Number(query.get('cursor') ?? Infinity))
        return [200, { items: older.slice(0, 50), nextCursor: older.length > 50 ? older[49].id : null } satisfies LogPage]
      }
      if (method === 'PUT' && path === '/topics/order') {
        for (const [i, slug] of OrderTopics.parse(body).order.entries()) topic(slug).position = slug === TOPICS[i].slug ? null : i
        return [200, topics]
      }
      if (method === 'PUT' && path === '/classifier') {
        const numbers = Object.entries(Classifier.parse(body))
        topics.classifier = Object.fromEntries(numbers.filter(([k, n]) => n !== CLASSIFIER[k as keyof Classifier]))
        return [200, topics]
      }
      const slug = TOPICS.find((t) => t.slug === path.split('/')[2])?.slug
      if (path.startsWith('/topics/') && slug) {
        if (method === 'PATCH') Object.assign(topic(slug), ChangeTopic.parse(body))
        else if (method === 'PUT') {
          for (const { word, weight } of ChangeWords.parse(body).words) {
            topics.words = topics.words.filter((w) => w.slug !== slug || w.word !== word)
            if (weight !== null && weight !== (shippedWords(slug).get(word) ?? 0)) topics.words.push({ slug, word, weight })
          }
        } else {
          topics.words = topics.words.filter((w) => w.slug !== slug)
          Object.assign(topic(slug), { nameVi: null, nameZh: null, emoji: null, color: null, hint: null, hidden: false, mergedInto: null })
        }
        return [200, topics]
      }
      if (!path.startsWith('/team')) return [404, 'not_found']
      if (!admin.confirmed) return [403, password(email) ? 'password_needed' : 'password_missing']
      if (method === 'POST') {
        const { email: other, role } = AddMember.parse(body)
        if (roleOf(other)) return [409, 'already_member']
        if (password(other) === undefined) return [404, 'unknown_email']
        const member = admin.join(other, role)
        admin.note('member.added', me, member, { role })
        return [201, member]
      }
      const member = team.find((m) => path === `/team/${m.id}`)
      if (!member) return [404, 'no_member']
      if (member.role === 'admin' && team.filter((m) => m.role === 'admin').length === 1) return [409, 'last_admin']
      const from = member.role
      if (method === 'DELETE') {
        admin.leave(member.email)
        admin.note('member.removed', me, { ...member }, { from })
      } else {
        member.role = ChangeMember.parse(body).role
        admin.note('member.changed', me, { ...member }, { from, role: member.role })
      }
      return [204]
    },
  }
  return admin
}
