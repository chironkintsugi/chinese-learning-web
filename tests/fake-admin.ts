import { AddMember, ChangeMember, Confirm, type Action, type LogDetail, type LogEntry, type LogPage, type Member, type Role, type Team } from '@schinese/shared'

/** The admin area in memory, for tests of the web app. The real rules are tested in server/test/admin.test.ts. */
export function fakeAdmin(idOf: (email: string) => string, password: (email: string) => string | null | undefined) {
  const team: Member[] = []
  /** Newest first. */
  const log: LogEntry[] = []
  const roleOf = (email: string | null) => team.find((m) => m.email === email)?.role ?? null
  const admin = {
    team, log, roleOf,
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
