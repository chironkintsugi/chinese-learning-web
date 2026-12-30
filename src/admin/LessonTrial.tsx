import { useEffect, useMemo, useState } from 'react'
import { CirclePlay } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { LessonId, minutesOf } from '@schinese/shared'
import Nothing from '../components/Nothing'
import { youtubeId } from '../custom'
import { CATEGORIES, type Lesson } from '../lessons'
import ComingSoon from '../pages/ComingSoon'
import { PracticeLesson } from '../pages/PracticePage'
import { TrialStore, type Mode } from '../store'
import { addPinyin, clean, pinyinFits, suggestLevel } from './article-text'
import { draftOfLesson, LESSON_WRITING, NEW_LESSON, shippedDraft, type LessonDraft } from './lesson-drafts'
import { timesFit, toLessonSentence, type LessonLine } from './lesson-text'
import LoadFailed from './LoadFailed'
import { useLoaded } from './use-writing'

/** What learners would get. */
function toPractice(id: string, d: LessonDraft, lines: LessonLine[]) {
  const sentences = lines.map(toLessonSentence)
  const lesson: Lesson = {
    id, title: clean(d.title) || 'Bài chưa có tiêu đề', hsk: d.level ?? suggestLevel(lines)?.level ?? 1, minutes: minutesOf(sentences), hanzi: d.cover, emoji: d.emoji || '🎧',
    hue: CATEGORIES.find((c) => c.slug === d.category)?.lessons[0].hue ?? 210, youtubeId: youtubeId(d.video.trim()) ?? undefined,
    source: clean(d.source), sourceUrl: /^https?:\/\//i.test(clean(d.sourceUrl)) ? clean(d.sourceUrl) : '',
  }
  return { lesson, sentences }
}

function Trial({ id, draft }: { id: string; draft: LessonDraft }) {
  const [params] = useSearchParams()
  const mode: Mode = params.get('mode') === 'shadowing' ? 'shadowing' : 'dictation'
  const back = `${LESSON_WRITING.path}/${id}`
  const [lines, setLines] = useState<LessonLine[] | null | 'failed'>(null)
  useEffect(() => { addPinyin(draft.lines).then((all) => setLines(all as LessonLine[]), () => setLines('failed')) }, [draft])
  const practice = useMemo(() => (Array.isArray(lines) && lines.length && lines.every((l) => pinyinFits(l) && timesFit(l)) ? toPractice(id, draft, lines) : null), [id, draft, lines])
  if (!lines) return <i className="skeleton tall" />
  if (!practice) {
    return (
      <Nothing icon={CirclePlay} title="Chưa luyện thử được" text={lines === 'failed' ? 'Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.' : 'Bài chưa có câu nào, hoặc có câu mà phiên âm hay thời gian chưa đúng.'}>
        <Link className="btn outline tall" to={back}>Về trang soạn bài</Link>
      </Nothing>
    )
  }
  return (
    <TrialStore>
      <PracticeLesson key={mode} mode={mode} {...practice} trial={{ back, address: (m) => `${back}/try${m === 'shadowing' ? '?mode=shadowing' : ''}` }} />
    </TrialStore>
  )
}

/** The lesson as learners would practice it, with what is not saved yet. Nothing of it counts. */
export default function LessonTrial() {
  const { id = '' } = useParams()
  const valid = LessonId.safeParse(id).success
  const { now, failure, load } = useLoaded(LESSON_WRITING, id, valid)
  const draft = useMemo(() => now && (now.draft ?? (now.saved && now.saved !== 'missing' ? draftOfLesson(now.saved) : shippedDraft(id) ?? NEW_LESSON)), [now, id])
  if (!valid || (now?.saved === 'missing' && !now.draft)) return <ComingSoon title="Không tìm thấy bài nghe" missing />
  if (!draft) return failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />
  return <Trial id={id} draft={draft} />
}
