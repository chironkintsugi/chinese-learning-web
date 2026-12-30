import {
  AddMember, ChangeMember, ChangeTopic, ChangeWords, Classifier, CLASSIFIER, Confirm, countHanzi, OrderTopics, SaveArticle, SaveLesson, shippedWords, sortArticle, TOPICS, topicsByRules,
  type Action, type Article, type ArticlePage, type LessonList, type LogDetail, type LogEntry, type LogPage, type Member, type Role, type StaffLesson, type Team, type TopicChange, type TopicChanges, type TopicSlug,
} from '@schinese/shared'

/** The admin area in memory, for tests of the web app. The real rules are tested in server/test/. */
export function fakeAdmin(idOf: (email: string) => string, password: (email: string) => string | null | undefined) {
  const team: Member[] = []
  /** Newest first. */
  const log: LogEntry[] = []
  const topics: TopicChanges = { topics: [], words: [], classifier: {} }
  /** The one saved last comes first. */
  const articles: Article[] = []
  const lessons: StaffLesson[] = []
  const topic = (slug: TopicSlug) => {
    const found = topics.topics.find((t) => t.slug === slug)
    if (found) return found
    const added: TopicChange = { slug, nameVi: null, nameZh: null, emoji: null, color: null, position: null, hidden: false, mergedInto: null }
    topics.topics.push(added)
    return added
  }
  const roleOf = (email: string | null) => team.find((m) => m.email === email)?.role ?? null
  const admin = {
    team, log, topics, topic, roleOf, articles, lessons,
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
      const { version: _, topics: chosen, ...content } = SaveArticle.parse({
        version: 0, title: '', sentences: [], topics: null, level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null, ...body,
      })
      const at = articles.findIndex((a) => a.id === id)
      const [before] = at < 0 ? [] : articles.splice(at, 1)
      const now = new Date().toISOString()
      const evidence = sortArticle(content, topics)
      const editor = { id: member.id, first: member.first, last: member.last }
      const article: Article = {
        ...content, id, version: (before?.version ?? 0) + 1, state: 'draft', evidence, topics: chosen ?? topicsByRules(evidence), topicsBy: chosen ? 'person' : 'rules',
        author: before ? before.author : editor, editor, createdAt: before?.createdAt ?? now, updatedAt: now,
      }
      articles.unshift(article)
      return article
    },
    /** The same for a lesson. */
    writeLesson(member: Member, id: string, body: Partial<SaveLesson>): StaffLesson {
      const { version: _, ...content } = SaveLesson.parse({
        version: 0, title: '', cover: '', emoji: '', category: null, youtubeId: '', sentences: [], level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null, ...body,
      })
      const at = lessons.findIndex((l) => l.id === id)
      const [before] = at < 0 ? [] : lessons.splice(at, 1)
      const now = new Date().toISOString()
      const editor = { id: member.id, first: member.first, last: member.last }
      const lesson: StaffLesson = { ...content, id, version: (before?.version ?? 0) + 1, author: before ? before.author : editor, editor, createdAt: before?.createdAt ?? now, updatedAt: now }
      lessons.unshift(lesson)
      return lesson
    },
    /** Status with a body, or with the code of an error. */
    answer(method: string, path: string, query: URLSearchParams, body: unknown, email: string | null): [number, (object | string)?] {
      if (!email) return [401, 'unauthorized']
      if (!roleOf(email)) return [404, 'not_found']
      if (method === 'GET' && path === '/topics') return [200, topics]
      const me = { ...team.find((m) => m.email === email)! }
      if (method === 'GET' && path === '/articles') {
        const show = query.get('show')
        const found = articles.filter((a) => (show === 'mine' ? a.author?.id === me.id : show !== 'topic' || !a.topics))
        const from = Number(query.get('cursor') ?? 0)
        const items = found.slice(from, from + 50).map(({ id, state, title, topics, level, author, updatedAt, sentences }) =>
          ({ id, state, title, topics, level, author, updatedAt, hanzi: sentences.reduce((n, s) => n + countHanzi(s.hanzi), 0) }))
        return [200, { items, nextCursor: found.length > from + 50 ? String(from + 50) : null } satisfies ArticlePage]
      }
      if (path.startsWith('/articles/') && method !== 'DELETE') {
        const id = path.split('/')[2]
        const article = articles.find((a) => a.id === id)
        if (method === 'GET') return article ? [200, article] : [404, 'no_article']
        const next = SaveArticle.parse(body)
        if (article && me.role !== 'admin' && article.author?.id !== me.id) return [403, 'not_author']
        if (article ? article.version !== next.version : next.version) return article ? [409, 'article_changed'] : [404, 'no_article']
        return [200, admin.write(me, id, next)]
      }
      if (method === 'GET' && path === '/lessons') {
        const video = query.get('video')
        const found = lessons.filter((l) => (query.get('show') !== 'mine' || l.author?.id === me.id) && (!video || l.youtubeId === video))
        const from = Number(query.get('cursor') ?? 0)
        const items = found.slice(from, from + 50).map(({ id, title, cover, emoji, category, youtubeId, level, author, updatedAt, sentences }) =>
          ({ id, title, cover, emoji, category, youtubeId, level, author, updatedAt, length: sentences.length }))
        return [200, { items, nextCursor: found.length > from + 50 ? String(from + 50) : null } satisfies LessonList]
      }
      if (path.startsWith('/lessons/') && method !== 'DELETE') {
        const id = path.split('/')[2]
        const lesson = lessons.find((l) => l.id === id)
        if (method === 'GET') return lesson ? [200, lesson] : [404, 'no_lesson']
        const next = SaveLesson.parse(body)
        if (lesson && me.role !== 'admin' && lesson.author?.id !== me.id) return [403, 'not_author']
        if (lesson ? lesson.version !== next.version : next.version) return lesson ? [409, 'lesson_changed'] : [404, 'no_lesson']
        return [200, admin.writeLesson(me, id, next)]
      }
      if (me.role !== 'admin') return [404, 'not_found']
      if (path.startsWith('/lessons/')) {
        const at = lessons.findIndex((l) => path === `/lessons/${l.id}`)
        if (at < 0) return [404, 'no_lesson']
        lessons.splice(at, 1)
        return [204]
      }
      if (path.startsWith('/articles/')) {
        const at = articles.findIndex((a) => path === `/articles/${a.id}`)
        if (at < 0) return [404, 'no_article']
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
          Object.assign(topic(slug), { nameVi: null, nameZh: null, emoji: null, color: null, hidden: false, mergedInto: null })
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
