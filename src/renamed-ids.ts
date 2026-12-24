// Ids were Vietnamese until December 2026. Saves and backups from before still contain the old ones,
// so the left-hand sides must stay as they are.

/** Category slugs; a lesson id is the slug plus its position, such as "animation-1". */
export const OLD_CATEGORIES = new Map([
  ['hoat-hinh', 'animation'], ['luyen-nghe', 'listening'], ['cong-nghe', 'technology'], ['giao-duc', 'education'],
  ['thanh-ngu', 'idioms'], ['gia-dinh', 'family'], ['giao-tiep', 'daily-life'], ['phong-van', 'interviews'],
  ['tieu-hoa-thuong', 'little-monk'], ['mua-sam', 'shopping'], ['tay-du-ky', 'journey-to-the-west'], ['khoa-hoc', 'science'],
])

export const OLD_SCENARIOS = new Map([
  ['chao-hoi', 'greetings'], ['ten-va-quoc-tich', 'name-and-nationality'], ['quan-ca-phe', 'coffee-shop'],
  ['nha-hang', 'restaurant'], ['cho-trai-cay', 'fruit-market'], ['lop-hoc', 'classroom'], ['hoi-duong', 'asking-directions'],
  ['mua-quan-ao', 'clothes-shopping'], ['gap-bac-si', 'doctor-visit'], ['khach-san', 'hotel'],
  ['ke-hoach-cuoi-tuan', 'weekend-plans'], ['phong-van', 'job-interview'], ['thue-nha', 'renting-a-home'],
  ['mang-xa-hoi', 'social-media'], ['bao-ton-van-hoa', 'cultural-preservation'],
])

export const OLD_GAMES = new Map([
  ['ban-tu', 'word-shooter'], ['trac-nghiem', 'quiz'], ['noi-tu', 'matching'], ['keo-tha', 'drag-and-drop'],
])

const lessonId = (id: string) => {
  const m = /^(.+)-(\d+)$/.exec(id)
  const slug = m && OLD_CATEGORIES.get(m[1])
  return slug ? `${slug}-${m[2]}` : id
}
const gameId = (id: string) => OLD_GAMES.get(id) ?? id

/** Entries already stored under the new id win over the old ones. */
function renameKeys<T>(all: Record<string, T>, rename: (id: string) => string): Record<string, T> {
  const entries = Object.entries(all)
  return Object.fromEntries([
    ...entries.filter(([id]) => rename(id) !== id).map(([id, v]) => [rename(id), v] as const),
    ...entries.filter(([id]) => rename(id) === id),
  ])
}

type Saved = {
  favorites: string[]
  dictation: Record<string, unknown>
  shadowing: Record<string, unknown>
  best: Record<string, unknown>
  talks: { scenarioId: string }[]
}

/** Gives old saved data the current ids. Data that already has them comes back unchanged. */
export function renameIds<T extends Saved>(s: T): T {
  return {
    ...s,
    favorites: [...new Set(s.favorites.map(lessonId))],
    dictation: renameKeys(s.dictation, lessonId),
    shadowing: renameKeys(s.shadowing, lessonId),
    best: renameKeys(s.best, gameId),
    talks: s.talks.map((t) => {
      const scenarioId = OLD_SCENARIOS.get(t?.scenarioId)
      return scenarioId ? { ...t, scenarioId } : t
    }),
  }
}
