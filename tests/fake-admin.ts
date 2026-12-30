import {
  AddMember, ChangeMember, ChangeTopic, ChangeWords, Classifier, CLASSIFIER, Confirm, OrderTopics, shippedWords, TOPICS,
  type Action, type LogDetail, type LogEntry, type LogPage, type Member, type Role, type Team, type TopicChange, type TopicChanges, type TopicSlug,
} from '@schinese/shared'

/** The admin area in memory, for tests of the web app. The real rules are tested in server/test/. */
export function fakeAdmin(idOf: (email: string) => string, password: (email: string) => string | null | undefined) {
  const team: Member[] = []
  /** Newest first. */
  const log: LogEntry[] = []
  const topics: TopicChanges = { topics: [], words: [], classifier: {} }
  const topic = (slug: TopicSlug) => {
    const found = topics.topics.find((t) => t.slug === slug)
    if (found) return found
    const added: TopicChange = { slug, nameVi: null, nameZh: null, emoji: null, color: null, position: null, hidden: false, mergedInto: null }
    topics.topics.push(added)
    return added
  }
  const roleOf = (email: string | null) => team.find((m) => m.email === email)?.role ?? null
  const admin = {
    team, log, topics, topic, roleOf,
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
    /** Status with a body, or with the code of an error. */
    answer(method: string, path: string, query: URLSearchParams, body: unknown, email: string | null): [number, (object | string)?] {
      if (!email) return [401, 'unauthorized']
      if (!roleOf(email)) return [404, 'not_found']
      if (method === 'GET' && path === '/topics') return [200, topics]
      if (roleOf(email) !== 'admin') return [404, 'not_found']
      const me = { ...team.find((m) => m.email === email)! }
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
