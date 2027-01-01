import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { BookA, Check, CloudAlert, Square, Volume2, X } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import type { Reading } from '@schinese/shared'
import { ApiFailure, explainFailure, getReading } from '../api'
import LessonSource from '../components/LessonSource'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import ReadingCard from '../components/ReadingCard'
import SaveWord from '../components/SaveWord'
import SpeedPicker from '../components/SpeedPicker'
import Toggle from '../components/Toggle'
import { useDeviceSettings } from '../device-settings'
import { locale } from '../i18n'
import { showTitle } from '../page-title'
import { hskText } from '../scenarios'
import { prepareVoice, useMandarinVoice, useSpeaker } from '../speech'
import { useStore } from '../store'
import { nameOf } from '../topic-name'
import { useReadingTime } from '../use-reading-time'
import { useWords } from '../use-words'
import { WORDS } from '../vocab'
import { plain, toWords, type Word } from '../words'
import ComingSoon from './ComingSoon'

/** Not with the schema, which would bring the words for sorting articles to every learner. */
const ID = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i

type Sentence = Reading['sentences'][number]
type LineProps = {
  sentence: Sentence; i: number; pinyin: boolean; meaning: boolean
  /** Place of the word that was tapped; null: none in this sentence. */
  picked: number | null
  playing: boolean
  onPick: (i: number, k: number, word: Word) => void
  /** null: the device has no voice. */
  onSay: ((i: number) => void) | null
}
/** Drawn again only when something about it changes: a long article has thousands of words. */
const Line = memo(function Line({ sentence, i, pinyin, meaning, picked, playing, onPick, onSay }: LineProps) {
  const words = useMemo(() => toWords(sentence), [sentence])
  return (
    <span className="read-line" aria-current={playing || undefined}>
      <span className="read-words" lang="zh-CN">
        {words.map((w, k) => (w.from < 0 ? <span key={k}>{w.text}</span> : (
          <button key={k} aria-pressed={picked === k} onClick={() => onPick(i, k, w)}>{pinyin && <small>{w.pinyin.join('')}</small>}{w.text}</button>
        )))}
      </span>
      {onSay && <button className="read-sound" aria-label={playing ? `Dừng câu ${i + 1}` : `Nghe câu ${i + 1}`} onClick={() => onSay(i)}>{playing ? <Square size={14} /> : <Volume2 size={14} />}</button>}
      {meaning && sentence.vi && <span className="translation" translate="no">{sentence.vi}</span>}
    </span>
  )
})

/** The meaning of the word that was tapped, always in sight. */
function Lookup({ word, onSay, onClose }: { word: Word; onSay: ((text: string) => void) | null; onClose: () => void }) {
  const { ready, failed } = useWords([{ id: word.text }])
  const known = WORDS.get(word.text)
  // Written the same but read in another way, such as 长 as cháng and zhǎng, it is another word
  const letters = (s: string) => plain(s).replace(/[^a-z]/g, '')
  const same = known && letters(known.pinyin) === letters(word.pinyin.join(''))
  const pinyin = same ? known.pinyin : word.pinyin.join(' ')
  const vi = same ? known.vi : ''
  return (
    <div className="lookup read-lookup">
      <p className="grow" role="status"><b lang="zh-CN">{word.text}</b> <span className="pinyin-text">{pinyin}</span> {vi ? <span translate="no">{vi}</span>
        : <span className="muted">{failed ? 'Không tải được nghĩa của từ' : ready ? 'Chưa có nghĩa trong bộ từ' : 'Đang tải nghĩa…'}</span>}</p>
      <div className="row">
        {onSay && <button className="icon-btn" aria-label="Nghe từ này" onClick={() => onSay(word.text)}><Volume2 size={16} /></button>}
        <Link className="btn outline" to={`/dictionary?q=${encodeURIComponent(word.text)}`}><BookA size={14} /> Từ điển</Link>
        <SaveWord label word={{ id: word.text, pinyin, vi }} />
        <button className="icon-btn" aria-label="Đóng" onClick={onClose}><X size={16} /></button>
      </div>
    </div>
  )
}

function Article({ article: a, list }: { article: Reading; list: string }) {
  const [{ readPinyin, readMeaning, speed }, change] = useDeviceSettings()
  const { reads, markRead } = useStore()
  const read = a.id in reads
  useReadingTime()
  const [picked, setPicked] = useState<{ i: number; k: number; word: Word } | null>(null)
  const [playing, setPlaying] = useState<number | null>(null)
  const hasVoice = useMandarinVoice()
  const { speaking, speak, stop } = useSpeaker(useCallback(() => {}, []))
  useEffect(prepareVoice, [])
  const now = speaking ? playing : null

  const say = useCallback((text: string) => {
    setPlaying(null)
    speak(text, Number(speed))
  }, [speak, speed])
  const pick = useCallback((i: number, k: number, word: Word) => {
    setPicked((p) => (p?.i === i && p.k === k ? null : { i, k, word }))
    say(word.text)
  }, [say])
  const saySentence = useCallback((i: number) => {
    if (now === i) return stop()
    setPlaying(i)
    speak(a.sentences[i].hanzi, Number(speed))
  }, [now, stop, speak, speed, a])

  const paragraphs = useMemo(() => {
    const all: { s: Sentence; i: number }[][] = []
    a.sentences.forEach((s, i) => (s.para || !all.length ? all.push([{ s, i }]) : all.at(-1)!.push({ s, i })))
    return all
  }, [a])
  const translated = a.sentences.some((s) => s.vi)
  return (
    <div className="mid read">
      <PageHeader back={{ to: `/reading${list && `?${list}`}`, label: 'Tất cả bài đọc' }} title={<span lang="zh-CN">{a.title}</span>}
        sub={<><span>{hskText(a.level)}</span>{a.topics.map((t) => <span key={t.slug} translate="no"><i>·</i>{nameOf(t)}</span>)}<i>·</i><span>{`${a.hanzi.toLocaleString(locale)} chữ Hán`}</span></>} />
      <div className="read-bar">
        <Toggle label="Phiên âm" checked={readPinyin} onChange={(readPinyin) => change({ readPinyin })} />
        {translated && <Toggle label="Dịch" checked={readMeaning} onChange={(readMeaning) => change({ readMeaning })} />}
        {hasVoice !== false && <SpeedPicker value={speed} onChange={(speed) => change({ speed })} />}
      </div>
      {!a.translated && <p className="muted small-text">{translated ? 'Một số câu chưa có bản dịch.' : 'Bài này chưa có bản dịch.'}</p>}
      {hasVoice === false && <p className="error">Máy chưa có giọng đọc tiếng Trung nên bạn chỉ thấy chữ.</p>}
      <div className={`read-text ${readPinyin ? 'with-pinyin' : ''} ${readMeaning && translated ? 'with-meaning' : ''}`}>
        {paragraphs.map((all) => (
          <div key={all[0].i} className="read-para">
            {all.map(({ s, i }) => (
              <Line key={i} sentence={s} i={i} pinyin={readPinyin} meaning={readMeaning} picked={picked?.i === i ? picked.k : null} playing={now === i} onPick={pick} onSay={hasVoice === false ? null : saySentence} />
            ))}
          </div>
        ))}
      </div>
      {picked && <Lookup key={picked.word.text} word={picked.word} onSay={hasVoice === false ? null : say} onClose={() => setPicked(null)} />}
      <div className="read-end">
        <button className={`btn big ${read ? 'outline' : 'white'}`} onClick={() => markRead(a.id, !read)}>{read ? 'Bỏ đánh dấu đã đọc' : <><Check size={16} /> Đánh dấu đã đọc</>}</button>
        <p role="status">{read && <><Check size={16} /> Đã đọc</>}</p>
      </div>
      <LessonSource {...a} />
      {a.next && (
        <section className="read-next">
          <h2>Bài tiếp theo</h2>
          <ul><ReadingCard article={a.next} list={list} /></ul>
        </section>
      )}
    </div>
  )
}

/** One article for learners. */
export default function ReadingPage() {
  const { id = '' } = useParams()
  const { state, pathname } = useLocation()
  const valid = ID.test(id)
  const [loaded, setLoaded] = useState<{ id: string; article: Reading | null } | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const [attempt, setAttempt] = useState(0)
  const now = loaded?.id === id ? loaded : null

  useEffect(() => {
    if (!valid) return
    let live = true
    setFailure(null)
    getReading(id).then((article) => live && setLoaded({ id, article }), (e) => {
      if (!live) return
      if (e instanceof ApiFailure && e.code === 'no_reading') setLoaded({ id, article: null })
      else setFailure(e)
    })
    return () => { live = false }
  }, [id, valid, attempt])
  // The heading comes after the answer
  useEffect(() => showTitle(pathname), [pathname, now])

  if (!valid || (now && !now.article)) return <ComingSoon title="Không tìm thấy bài đọc" missing />
  if (now?.article) return <Article key={id} article={now.article} list={typeof state?.list === 'string' ? state.list : ''} />
  if (failure !== null) {
    return <Nothing alert icon={CloudAlert} title="Chưa tải được bài đọc" text={explainFailure(failure)}><button className="btn outline tall" onClick={() => setAttempt(attempt + 1)}>Thử lại</button></Nothing>
  }
  return <div className="mid" role="status"><span className="sr-only">Đang tải bài đọc…</span><i className="skeleton tall" /></div>
}
