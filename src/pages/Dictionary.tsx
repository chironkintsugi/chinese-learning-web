import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, ChevronDown, CloudAlert, Search, SearchX, Volume2, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import HanziPad from '../components/HanziPad'
import Nothing from '../components/Nothing'
import SaveWord from '../components/SaveWord'
import Segmented from '../components/Segmented'
import StrokeCredit from '../components/StrokeCredit'
import { antonymsOf, examplesOf, loadDictionary, meaningsOf, search, synonymsOf, type Entry, type From } from '../dictionary'
import { hskLabel } from '../scenarios'
import { useMaleVoice, useSpeaker, type Gender } from '../speech'
import { hanziOf } from '../strokes'
import { LEVEL_OF, loadLevels, WORDS } from '../vocab'

/** Searching reads the whole dictionary, so it waits for a pause in typing. */
const PAUSE = 150
const DIRECTIONS: { value: From; label: string }[] = [{ value: 'zh', label: 'Trung → Việt' }, { value: 'vi', label: 'Việt → Trung' }]
const NOTES: Record<From, string[]> = {
  zh: ['Tra bằng chữ Hán', 'Tra bằng pinyin', 'Nghĩa & ví dụ', 'Cách viết'],
  vi: ['Tra bằng tiếng Việt', 'Không cần gõ dấu', 'Nghĩa & ví dụ', 'Cách viết'],
}

/** Order of the strokes and a sheet to try them. */
function HowToWrite({ word }: { word: string }) {
  const chars = [...new Set(hanziOf(word))]
  const [char, setChar] = useState(chars[0])
  const [done, setDone] = useState(false)
  if (!char) return null
  const pick = (c: string) => {
    setDone(false)
    setChar(c)
  }
  return (
    <>
      <h3>Cách viết</h3>
      <div className="entry-write">
        {chars.length > 1 && <div className="pills" role="group" aria-label="Chọn chữ để viết">{chars.map((c) => <button key={c} lang="zh-CN" aria-pressed={c === char} onClick={() => pick(c)}>{c}</button>)}</div>}
        <HanziPad key={char} char={char} outline onDone={() => setDone(true)} />
        <p className="good" role="status">{done && 'Viết đúng rồi!'}</p>
      </div>
    </>
  )
}

function Detail({ e, go, say }: { e: Entry; go: (q: string) => void; say: (t: string, g?: Gender) => void }) {
  const hasMale = useMaleVoice()
  const examples = useMemo(() => examplesOf(e.simp), [e.simp])
  const related = [['Từ gần nghĩa', synonymsOf(e.simp)], ['Từ trái nghĩa', antonymsOf(e.simp)]] as const
  return (
    <div className="entry-body">
      <div className="row wrap entry-tools">
        {hasMale ? <>
          <button className="btn outline" onClick={() => say(e.simp, 'female')}><Volume2 size={15} /> Giọng nữ</button>
          <button className="btn outline" onClick={() => say(e.simp, 'male')}><Volume2 size={15} /> Giọng nam</button>
        </> : <button className="btn outline" onClick={() => say(e.simp)}><Volume2 size={15} /> Nghe phát âm</button>}
        <SaveWord label word={{ id: e.simp, pinyin: e.pinyin, vi: WORDS.get(e.simp)?.vi ?? e.senses.slice(0, 2).join('; ') }} />
        {e.trad && <span className="muted">Phồn thể: <span lang="zh-CN">{e.trad}</span></span>}
      </div>
      <h3>Nghĩa</h3>
      <ol className="senses" translate="no">{meaningsOf(e).map((s, i) => <li key={i} translate="no">{s}</li>)}</ol>
      {e.measures.length > 0 && <><h3>Lượng từ</h3><p className="pills" lang="zh-CN">{e.measures.map((m) => <button key={m} onClick={() => go(m)}>{m}</button>)}</p></>}
      {examples.length > 0 && (
        <><h3>Ví dụ</h3><ul className="examples">{examples.map((x) => (
          <li key={x.zh}><button className="icon-btn" aria-label="Nghe câu ví dụ" onClick={() => say(x.zh)}><Volume2 size={14} /></button><div><p lang="zh-CN">{x.zh}</p><small translate="no">{x.vi}</small></div></li>
        ))}</ul></>
      )}
      <HowToWrite word={e.simp} />
      {related.map(([title, words]) => words.length > 0 && <div key={title}><h3>{title}</h3><p className="pills" lang="zh-CN">{words.map((w) => <button key={w} onClick={() => go(w)}>{w}</button>)}</p></div>)}
    </div>
  )
}

export default function Dictionary() {
  const [params, setParams] = useSearchParams()
  const address = params.toString()
  const urlQuery = params.get('q') ?? ''
  const urlFrom: From = params.get('from') === 'vi' ? 'vi' : 'zh'
  // The input keeps its own text: the router updates the URL slower than typing, so reading from the URL would drop characters
  const [query, setQuery] = useState(urlQuery)
  const [from, setFrom] = useState(urlFrom)
  const written = useRef<string[]>([]) // addresses set here that the router has not shown yet
  const [asked, setAsked] = useState({ q: urlQuery, from: urlFrom }) // what the results belong to
  const [data, setData] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [open, setOpen] = useState<string | null>(null) // open entry; null: open the first one
  const { speak } = useSpeaker(() => {})

  useEffect(() => {
    let live = true
    setFailed(false)
    Promise.all([loadDictionary(), loadLevels()]).then(([d]) => live && setData(d), () => live && setFailed(true))
    return () => { live = false }
  }, [attempt])

  useEffect(() => {
    const t = setTimeout(() => setAsked({ q: query, from }), PAUSE)
    return () => clearTimeout(t)
  }, [query, from])
  useEffect(() => {
    const next = new URLSearchParams({ ...(query && { q: query }), ...(from === 'vi' && { from }) })
    if (next.toString() === (written.current.at(-1) ?? address)) return
    const t = setTimeout(() => {
      written.current.push(next.toString())
      setParams(next, { replace: true })
    }, 250)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, from])
  useEffect(() => {
    // Only accept URL changes from outside (back button, menu clicks), never what this page wrote itself
    const own = written.current.indexOf(address)
    if (own >= 0) {
      written.current.splice(0, own + 1)
      return
    }
    written.current = []
    setQuery(urlQuery)
    setFrom(urlFrom)
  }, [address, urlQuery, urlFrom])

  const results = useMemo(() => (data ? search(data, asked.q, asked.from) : []), [data, asked])
  const other: From = asked.from === 'zh' ? 'vi' : 'zh'
  const elsewhere = useMemo(() => !!data && !results.length && search(data, asked.q, other, 1).length > 0, [data, results, asked, other])
  const waiting = query !== asked.q || from !== asked.from
  const go = (q: string, to = from) => {
    setOpen(null)
    setQuery(q)
    setFrom(to)
  }
  const say = (t: string, g?: Gender) => speak(t, 0.8, g)

  return (
    <div className={`dictionary ${query ? 'has-query' : ''}`}>
      <h1 className="sr-only">Từ điển</h1>
      <Segmented label="Chiều tra" value={from} options={DIRECTIONS} onChange={(to) => go(query, to)} />
      <div className="search-box" role="search">
        <Search size={18} />
        <input autoFocus={matchMedia('(hover: hover)').matches} value={query} onChange={(e) => go(e.target.value)} aria-label="Tìm trong từ điển" autoComplete="off" spellCheck={false} placeholder={from === 'zh' ? 'Nhập chữ Hán hoặc pinyin…' : 'Nhập tiếng Việt…'} />
        {query && <button className="icon-btn" aria-label="Xóa ô tìm" onClick={() => go('')}><X size={16} /></button>}
      </div>

      {!query.trim() ? (
        <section className="dict-intro">
          <span className="round-icon white"><BookOpen size={22} /></span>
          <h2>{from === 'zh' ? 'Từ điển Trung – Việt' : 'Từ điển Việt – Trung'}</h2>
          <ul className="pills">{NOTES[from].map((text) => <li key={text}>{text}</li>)}</ul>
        </section>
      ) : failed ? (
        <Nothing icon={CloudAlert} alert text="Không tải được từ điển."><button className="btn outline tall" onClick={() => setAttempt(attempt + 1)}>Thử lại</button></Nothing>
      ) : !data || (waiting && !results.length) ? (
        <div className="entries" role="status">
          {!data && <span className="sr-only">Đang tải từ điển…</span>}
          {[0, 1, 2, 3].map((i) => <i key={i} className="skeleton tall" />)}
        </div>
      )
      : results.length ? (
        <ul className="entries">
          {results.map((e, i) => {
            const id = `${e.simp}|${e.pinyin}`
            const shown = open === null ? i === 0 : open === id
            const level = LEVEL_OF.get(e.simp)
            return (
              <li key={`${id}|${e.trad}|${i}`}>
                <button className="entry" aria-expanded={shown} onClick={() => setOpen(shown ? '' : id)}>
                  <b lang="zh-CN">{e.simp}</b><span className="pinyin-text">{e.pinyin}</span>
                  {level && <span className="tag-hsk">{hskLabel(level)}</span>}
                  <span className="clip" translate="no">{shown ? '' : meaningsOf(e).join('; ')}</span><ChevronDown size={16} />
                </button>
                {shown && <Detail e={e} go={(q) => go(q, 'zh')} say={say} />}
              </li>
            )
          })}
        </ul>
      ) : (
        <Nothing icon={SearchX} text="Không tìm thấy từ nào.">
          {elsewhere && <button className="btn outline tall" onClick={() => go(query, other)}>{other === 'vi' ? 'Tìm theo chiều Việt → Trung' : 'Tìm theo chiều Trung → Việt'}</button>}
        </Nothing>
      )}
      <p className="credit">Dữ liệu: <a href="https://github.com/ph0ngp/CVDICT" target="_blank" rel="noreferrer">CVDICT</a> của Phong Phan, dựa trên CC-CEDICT, giấy phép <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Nghĩa được dịch phần lớn bằng máy nên có thể có chỗ chưa chuẩn.</p>
      {results.length > 0 && query.trim() && <StrokeCredit />}
    </div>
  )
}
