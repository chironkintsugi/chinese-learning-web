import { keyOf, KINDS, merge, SyncRequest, type Changes, type Kind, type Row, type SyncResponse } from '@schinese/shared'

/** The synced data of one account in memory, for tests of the web app. The real rules are tested in server/test/sync.test.ts. */
export function fakeSync() {
  const rows = new Map<string, { kind: Kind; row: Row; rev: number; device: string }>()
  let rev = 0
  let epoch = 1
  /** Newest changes of one kind, deletions included. */
  const all = <K extends Kind>(kind: K) => [...rows.values()].filter((r) => r.kind === kind).map((r) => r.row as Row<K>)
  const put = (kind: Kind, row: Row, device = '') => {
    const id = `${kind} ${keyOf(kind, row as never)} ${kind === 'minutes' ? device : ''}`
    const before = rows.get(id)?.row
    if (JSON.stringify(before) === JSON.stringify(row)) return
    const after = before ? merge(kind, before as never, row as never) as Row : row
    rows.set(id, { kind, rev, device, row: after })
    if (kind !== 'videos' || !(after as Row<'videos'>).deleted) return
    for (const [key, r] of rows) if (r.kind === 'scores' && (r.row as Row<'scores'>).lesson === `yt-${(after as Row<'videos'>).id}`) rows.delete(key)
  }
  return {
    all,
    /** A change that some other device has already sent. */
    put: (kind: Kind, row: Row) => { rev++; put(kind, row) },
    /** Whether the request comes from a device that has not heard of an erase yet. */
    stale: (body: unknown) => (SyncRequest.parse(body).epoch ?? epoch) !== epoch,
    erase() {
      for (const [id, { kind }] of rows) if (kind !== 'profile') rows.delete(id)
      rev++
      return { epoch: ++epoch }
    },
    sync(body: unknown): SyncResponse {
      const { deviceId, since, changes } = SyncRequest.parse(body)
      rev++
      for (const kind of KINDS) for (const row of changes[kind] ?? []) put(kind, row, deviceId)
      const out: Changes = {}
      const others = new Map<string, Row<'minutes'>>()
      for (const { kind, row, rev: at, device } of rows.values()) {
        if (kind === 'minutes') {
          const m = row as Row<'minutes'>
          if (device !== deviceId) others.set(keyOf(kind, m), { ...m, minutes: m.minutes + (others.get(keyOf(kind, m))?.minutes ?? 0) })
        } else if (at > since) ((out[kind] ??= []) as Row[]).push(row)
      }
      return { epoch, rev, premiumUntil: null, changes: { ...out, minutes: [...others.values()] } }
    },
  }
}
export type FakeSync = ReturnType<typeof fakeSync>
