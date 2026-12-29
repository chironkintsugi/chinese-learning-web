import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, PenLine, Search, Volume2, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import HanziPad from '../components/HanziPad'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import SetPicker from '../components/SetPicker'
import Toggle from '../components/Toggle'
import WithWords from '../components/WithWords'
import { useTokens } from '../pinyin'
import { useSpeaker } from '../speech'
import { useStore } from '../store'
import { hanziOf } from '../strokes'
import { findSet, WORDS, wordsOf } from '../vocab'

type Item = { id: string; pinyin: string; vi?: string }

/** Goes through the words, one character at a time. */
function Practice({ words }: { words: Item[] }) {
  const { addPractice } = useStore()
  const { speak } = useSpeaker(() => {})
  const steps = words.flatMap((w, word) => hanziOf(w.id).map((char, i) => ({ word, char, i })))
  const [at, setAt] = useState(0)
  const [outline, setOutline] = useState(true)
  const [done, setDone] = useState(false)
  const since = useRef(0)
  useEffect(() => { since.current = performance.now() }, [at])

  const { word, char, i } = steps[at]
  const { id, pinyin, vi } = words[word]
  const go = (to: number) => {
    setDone(false)
    setAt(to)
  }
  const finish = () => {
    addPractice('vocab', Math.min(60, (performance.now() - since.current) / 1000) / 60)
    since.current = performance.now()
    setDone(true)
  }
  return (
    <div className="write-area">
      <div className="write-pad">
        <HanziPad key={at} char={char} outline={outline} onDone={finish} />
        <div className="row pad-actions">
          <button className="icon-btn" aria-label="Chữ trước" disabled={!at} onClick={() => go(at - 1)}><ArrowLeft size={18} /></button>
          <Toggle label="Hiện chữ mờ" checked={outline} onChange={setOutline} />
          <button className={`btn ${done ? 'white' : 'outline'}`} disabled={at === steps.length - 1} onClick={() => go(at + 1)}>Chữ tiếp theo <ArrowRight size={16} /></button>
        </div>
        <p className="good center" role="status">{done && 'Viết đúng rồi!'}</p>
      </div>
      <div className="write-word">
        <div className="card-word">
          <b lang="zh-CN">{[...id].map((c, n) => <span key={n} className={c === char && hanziOf(id.slice(0, n)).length === i ? 'now' : ''}>{c}</span>)}</b>
          <span>{pinyin}</span>
          <button className="icon-btn" aria-label={`Nghe ${id}`} onClick={() => speak(id, 0.8)}><Volume2 size={16} /></button>
        </div>
        {vi && <p className="muted" translate="no">{vi}</p>}
      </div>
      {words.length > 1 && (
        <div className="pills" role="group" aria-label="Chọn từ để viết">
          {words.map((w, n) => {
            const first = steps.findIndex((s) => s.word === n)
            return first >= 0 && <button key={n} lang="zh-CN" aria-pressed={n === word} onClick={() => go(first)}>{w.id}</button>
          })}
        </div>
      )}
    </div>
  )
}

/** Characters somebody typed. */
function Typed({ text }: { text: string }) {
  const words = useTokens(text).filter((t) => hanziOf(t.text).length).map((t) => ({ id: t.text, pinyin: t.pinyin }))
  return <WithWords words={words}>{() => <Practice words={words.map((w) => ({ ...w, vi: WORDS.get(w.id)?.vi }))} />}</WithWords>
}

export default function Writing() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [input, setInput] = useState(q)
  useEffect(() => setInput(q), [q])
  const asked = findSet(params.get('set')) ?? findSet('hsk-1-1')!
  const set = asked.key === asked.level.slug ? findSet(`${asked.key}-1`)! : asked
  const chars = hanziOf(q).slice(0, 50).join('')

  const search = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) setParams({ q: input.trim() })
  }
  return (
    <div className="mid writing">
      <PageHeader icon={PenLine} title="Luyện viết" sub="Xem thứ tự nét rồi viết từng chữ Hán" />
      <form className="search-box" role="search" onSubmit={search}>
        <Search size={18} />
        <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Chữ muốn viết" placeholder="Nhập chữ Hán muốn viết…" autoComplete="off" spellCheck={false} maxLength={50} />
        {q && <button type="button" className="icon-btn" aria-label="Xóa ô tìm" onClick={() => setParams({})}><X size={16} /></button>}
        <button className="btn white" disabled={!input.trim()}>Viết</button>
      </form>
      {q ? (chars ? <Typed key={q} text={chars} /> : <Nothing icon={PenLine} text={<>Hãy nhập chữ Hán, ví dụ <b lang="zh-CN">你好</b>.</>} />) : (
        <>
          <div className="write-set">
            <SetPicker set={set} onPick={(key) => setParams({ set: key }, { replace: true })} />
            <Link className="btn outline tall" to={`/vocabulary/${set.key}/practice?mode=write`}>Luyện bộ này có lịch ôn</Link>
          </div>
          <WithWords words={set.words}>{() => <Practice key={set.key} words={wordsOf(set.words)} />}</WithWords>
        </>
      )}
      <p className="credit">Dữ liệu nét chữ: <a href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noreferrer">Make Me a Hanzi</a> và <a href="https://github.com/chanind/hanzi-writer" target="_blank" rel="noreferrer">Hanzi Writer</a>, <a href="/licenses/arphic-public-license.txt" target="_blank" rel="noreferrer">giấy phép Arphic</a>.</p>
    </div>
  )
}
