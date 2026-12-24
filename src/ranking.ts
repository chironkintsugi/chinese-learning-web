import { leaders, type Leader, type Metric, type Period } from './data'
import { locale, tr } from './i18n'
import { addDays, dayKey, formatMinutes, practiceXp, useStore, XP_PER_CHECKIN } from './store'

export type Ranked = Leader & { rank: number; me?: boolean }

/** Leaderboard made of sample learners plus your real results. */
export function useRanking(period: Period, metric: Metric) {
  const { minutes, checkins, name, streak, isPremium } = useStore()
  const now = new Date()
  const start = dayKey(period === 'week' ? addDays(now, -((now.getDay() + 6) % 7)) : new Date(now.getFullYear(), now.getMonth(), 1))
  const days = Object.entries(minutes).filter(([day]) => day >= start).map(([, m]) => m)
  const value = metric === 'time'
    ? days.flatMap((m) => Object.values(m)).reduce((a, b) => a + b, 0)
    : checkins.filter((d) => d >= start).length * XP_PER_CHECKIN + days.reduce((n, m) => n + practiceXp(m), 0)
  const mine = { name, color: '#2f6690', streak, premium: isPremium, value, me: true }
  const list: Ranked[] = [...leaders(period, metric), mine].sort((a, b) => b.value - a.value).map((l, i) => ({ ...l, rank: i + 1 }))
  return { list, me: list.find((l) => l.me)! }
}

export const formatScore = (metric: Metric, v: number) =>
  metric === 'points' ? `${v.toLocaleString(locale)} XP` : tr(v < 60 ? `${Math.floor(v)}m` : formatMinutes(v))
