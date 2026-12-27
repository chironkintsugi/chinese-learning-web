import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, BookOpen, ChartNoAxesColumn, ChevronDown, CircleCheck, CircleHelp, CircleX, Clock, Globe, Headphones, Layers, Mic, Moon, Play, RefreshCw, Sparkles, Sun, Volume2, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Cover from '../components/Cover'
import { Logo } from '../components/Sidebar'
import { BRAND } from '../data'
import { GAMES } from '../games'
import { lang, locale, setLang } from '../i18n'
import { CATEGORIES } from '../lessons'
import { hskLabel, SCENARIOS } from '../scenarios'
import { currentTheme, setTheme } from '../theme'
import { FREE_VIDEOS, FREE_WORDS } from '../store'
import { TRANSCRIPTS } from '../transcripts'
import { LEVELS, WORDS } from '../vocab'

/** Only lessons that can be practiced, the easiest first. */
const LESSONS = CATEGORIES.flatMap((c) => c.lessons.map((l) => ({ ...l, category: c })))
  .filter((l) => l.id in TRANSCRIPTS).sort((a, b) => a.hsk - b.hsk)
const FIRST = LESSONS[0]
const SENTENCE = TRANSCRIPTS[FIRST.id][0]
const CHARS = [...SENTENCE.hanzi].filter((c) => /\p{Script=Han}/u.test(c)).map((c, i) => ({ c, pinyin: SENTENCE.pinyin[i] }))
const WORD_COUNT = LEVELS.reduce((n, l) => n + l.words.length, 0)
const WORD = WORDS.get('学习')!
const LEVEL_NAMES = ['Cơ bản nhất', 'Sơ cấp', 'Trung cấp thấp', 'Trung cấp', 'Trung cấp cao', 'Cao cấp', 'Thành thạo']
const FAQ = [
  [`${BRAND} là gì?`, 'Ứng dụng web giúp người Việt học tiếng Trung bằng cách nghe chép, nói nhại, luyện hội thoại và ôn từ vựng HSK.'],
  ['Học có mất phí không?', `Không. Gói miễn phí dùng được mọi cách luyện, lưu được ${FREE_WORDS} từ và thêm được ${FREE_VIDEOS} video. Premium bỏ hai giới hạn này, hiện là bản dùng thử và chưa thu tiền.`],
  ['Video YouTube nào cũng học được à?', 'Được, nếu bạn có phụ đề tiếng Trung của video. Dán phụ đề vào là video thành bài Dictation và Shadowing.'],
  ['Dictation và Shadowing là gì?', 'Dictation là nghe rồi gõ lại câu vừa nghe. Shadowing là nghe rồi nói lại, app so lời bạn nói với câu mẫu.'],
  ['Có cần tài khoản không?', 'Có. Tài khoản miễn phí, chỉ cần email và mật khẩu.'],
  ['Tiến độ học lưu ở đâu?', 'Trong tài khoản của bạn và trong trình duyệt bạn đang dùng. Đăng nhập trên máy khác là thấy lại tiến độ.'],
  ['Có app trên điện thoại không?', 'Chưa có app riêng. Bạn mở trang này bằng trình duyệt trên điện thoại là học được.'],
]
const LINKS: { title: string; items: [to: string, label: string][] }[] = [
  { title: 'Luyện tập', items: [['/dictation', 'Dictation'], ['/shadowing', 'Shadowing'], ['/speaking', 'Luyện nói'], ['/vocabulary', 'Luyện từ vựng'], ['/games', 'Trò chơi']] },
  { title: 'Khám phá', items: [['/dictionary', 'Từ điển'], ['/premium', 'Gói Premium'], ['/changelog', 'Nhật ký cập nhật']] },
]

function Title({ icon, tag, title, children }: { icon?: ReactNode; tag: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="land-title">
      <span className="land-tag">{icon}<span>{tag}</span></span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}

function LessonTile({ lesson }: { lesson: (typeof LESSONS)[number] }) {
  return (
    <Link className="land-lesson" to={`/dictation/${lesson.id}`}>
      <Cover {...lesson}>
        <span className={`hsk hsk-${lesson.hsk}`}>HSK {lesson.hsk}</span>
        <span className="duration"><Clock size={12} /> {lesson.minutes} phút</span>
        <span className="land-play"><Play size={18} fill="currentColor" /></span>
      </Cover>
      <div>
        <h3>{lesson.title}</h3>
        <span className="land-tag small"><span>{lesson.category.title}</span>{lang === 'vi' && lesson.category.hanzi && <span lang="zh-CN">{lesson.category.hanzi}</span>}</span>
      </div>
    </Link>
  )
}

/** A picture of a screen, drawn with real content so that it follows theme and language. Not interactive. */
function Screen({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="land-screen" aria-hidden="true">
      <div className="land-bar"><i /><i /><i /><span translate="no">{path}</span></div>
      <div className="land-view">{children}</div>
    </div>
  )
}

const Chars = ({ hidden = 0 }: { hidden?: number }) => (
  <div className="land-chars">
    {CHARS.map(({ c, pinyin }, i) => (
      <span key={i} className={i < CHARS.length - hidden ? 'right' : ''} translate="no"><small>{pinyin}</small><b lang="zh-CN">{i < CHARS.length - hidden ? c : '·'}</b></span>
    ))}
  </div>
)

function Feature({ screen, tag, title, text, points, to, action }: { screen: ReactNode; tag: string; title: string; text: string; points: string[]; to: string; action: string }) {
  return (
    <article className="land-feature">
      {screen}
      <div>
        <span className="land-tag">{tag}</span>
        <h3>{title}</h3>
        <p className="land-text">{text}</p>
        <ul>{points.map((p) => <li key={p}><CircleCheck size={18} /> <span>{p}</span></li>)}</ul>
        <Link className="btn outline big" to={to}>{action} <ArrowRight size={16} /></Link>
      </div>
    </article>
  )
}

/** Parts that slide up one by one when they are scrolled into view. */
const RISING = '.land-title, .land-lesson, .land-more, .land-card, .land-vs, .land-feature > *, .land-level, .land-numbers > div, .land-faq details, .land-end, .land-links > *'

function useRise() {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Only what is still below the window waits, so nothing already on screen disappears
    const waiting = [...root.current!.querySelectorAll(RISING)].filter((el) => el.getBoundingClientRect().top > innerHeight)
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target)
        target.classList.remove('land-wait')
        target.animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: Math.min(i, 5) * 90, easing: 'cubic-bezier(.2, .7, .2, 1)', fill: 'backwards' })
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    for (const el of waiting) {
      el.classList.add('land-wait')
      observer.observe(el)
    }
    return () => {
      observer.disconnect()
      waiting.forEach((el) => el.classList.remove('land-wait'))
    }
  }, [])
  return root
}

/** Start page for people who are not signed in. */
export default function Landing() {
  const root = useRise()
  const [theme, pickTheme] = useState(currentTheme)
  const light = theme.endsWith('light')
  const switchTheme = () => {
    const family = theme.replace(/-?(light|dark)$/, '')
    const next = `${family ? `${family}-` : ''}${light ? 'dark' : 'light'}`
    setTheme(next)
    pickTheme(next)
  }

  return (
    <div className="landing" ref={root}>
      <header className="land-top">
        <Link to="/" className="brand-link"><Logo /> {BRAND}</Link>
        <div className="row">
          <button className="land-lang" aria-label={lang === 'zh' ? 'Đổi sang tiếng Việt' : 'Đổi sang tiếng Trung'} onClick={() => setLang(lang === 'zh' ? 'vi' : 'zh')}>
            <Globe size={16} /> <span translate="no">{lang === 'zh' ? 'VI' : '中'}</span>
          </button>
          <button className="icon-btn" aria-label={light ? 'Dùng giao diện tối' : 'Dùng giao diện sáng'} onClick={switchTheme}>{light ? <Sun size={16} /> : <Moon size={16} />}</button>
          <Link className="btn white" to="/login">Đăng nhập</Link>
        </div>
      </header>

      <main>
        <section className="land-hero">
          <div className="land-intro">
            <div className="land-tags">
              <span className="land-tag"><Zap size={14} className="amber" /> <span>Học tiếng Trung chủ động</span></span>
              <span className="land-tag"><Sparkles size={14} className="green" /> <span>Miễn phí</span></span>
            </div>
            <h1><span>Học tiếng Trung</span> <em>thú vị và hiệu quả</em> <span>hơn mỗi ngày</span></h1>
            <p>Nghe chép, nói nhại, luyện hội thoại và ôn từ vựng HSK, kèm từ điển Trung – Việt.</p>
            <div className="land-actions">
              <Link className="btn white land-btn" to="/register"><Sparkles size={16} /> Học miễn phí ngay</Link>
              <a className="btn outline land-btn" href="#lessons"><BookOpen size={16} /> Xem bài học</a>
            </div>
            <ul className="land-checks">
              <li><CircleCheck size={16} /> <span>Bài nghe có sẵn hoặc video YouTube của bạn</span></li>
              <li><CircleCheck size={16} /> <span>Đăng ký miễn phí, chỉ cần email</span></li>
              <li><CircleCheck size={16} /> <span>Tiến độ lưu ngay trên máy bạn</span></li>
            </ul>
          </div>
          <Link className="land-demo" to={`/dictation/${FIRST.id}`} aria-label="Học thử bài đầu tiên">
            <Screen path="/dictation">
              <div className="land-practice">
                <Cover {...FIRST}><span className="land-play big"><Play size={26} fill="currentColor" /></span></Cover>
                <div className="land-input" lang="zh-CN">{CHARS.slice(0, -3).map((x) => x.c).join('')}<i /></div>
                <Chars hidden={3} />
              </div>
            </Screen>
          </Link>
        </section>

        <section id="lessons" className="land-wide">
          <Title icon={<Sparkles size={14} />} tag="Bài học nổi bật" title="Bắt đầu với bốn bài dễ nhất">Câu ngắn, từ quen thuộc, hợp với người mới bắt đầu.</Title>
          <div className="land-lessons">{LESSONS.slice(0, 4).map((l) => <LessonTile key={l.id} lesson={l} />)}</div>
        </section>

        <section className="land-wide land-close">
          <Title icon={<BookOpen size={14} />} tag="Khám phá thư viện" title="Khám phá thư viện bài học">Đăng nhập để luyện Dictation và Shadowing với mọi bài.</Title>
          <div className="land-lessons">{LESSONS.slice(4, 12).map((l) => <LessonTile key={l.id} lesson={l} />)}</div>
          <div className="land-more"><Link className="btn outline big" to="/dictation">Xem tất cả bài học <ArrowRight size={16} /></Link></div>
        </section>

        <section className="land-band">
          <Title tag="Phương pháp học" title="Tại sao nên thực hành chủ động?">Nghe rồi tự gõ, nói rồi tự sửa: bạn nhớ nhờ làm, không chỉ nhờ xem.</Title>
          <div className="land-versus">
            <div className="land-card passive">
              <h3>Học thụ động</h3>
              <p className="muted">Chỉ xem video thông thường</p>
              <ul>
                {['Xem video có phụ đề xong để đó', 'Tra từ rồi quên ngay', 'Ngại nói vì sợ sai', 'Không biết mình tiến bộ ra sao'].map((t) => <li key={t}><CircleX size={16} /> <b>{t}</b></li>)}
              </ul>
            </div>
            <span className="land-vs" aria-hidden="true" translate="no">VS</span>
            <div className="land-card active">
              <span className="land-pick">Nên chọn</span>
              <h3>Thực hành chủ động</h3>
              <p className="muted">Tương tác với từng câu, từng từ</p>
              <ul>
                <li><Headphones size={16} /> <div><b>Gõ lại những gì nghe được</b><small>Dictation giúp tai quen với từng âm tiết.</small></div></li>
                <li><Mic size={16} /> <div><b>Nói lại và xem điểm từng câu</b><small>Shadowing so lời bạn nói với câu mẫu.</small></div></li>
                <li><RefreshCw size={16} /> <div><b>Ôn từ đúng lúc sắp quên</b><small>Từ khó gặp lại sớm, từ dễ giãn dần.</small></div></li>
                <li><ChartNoAxesColumn size={16} /> <div><b>Theo dõi tiến độ bằng số liệu</b><small>Chuỗi ngày học, thời gian và điểm từng kỹ năng.</small></div></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="land-features">
          <Title tag="Các cách luyện" title="Bốn cách để dùng tiếng Trung thật">Tự nghe, tự nói, tự tra. Đừng chỉ xem.</Title>
          <Feature
            tag="Dictation" title="Nghe và chép chính tả" text="Nghe từng câu rồi gõ lại bằng chữ Hán hoặc pinyin. App chỉ ra ngay chữ nào đúng, chữ nào sai."
            points={['Nghe từng câu ngắn, chỉnh được tốc độ', 'Gõ được cả chữ Hán lẫn pinyin', 'Thêm video YouTube có phụ đề của bạn']} to="/dictation" action="Thử Dictation"
            screen={
              <Screen path="/dictation">
                <div className="land-input" lang="zh-CN">{SENTENCE.hanzi}</div>
                <Chars />
                <p className="land-vi" translate="no">{SENTENCE.vi}</p>
              </Screen>
            }
          />
          <Feature
            tag="Shadowing" title="Nói nhại theo câu mẫu" text="Nghe câu mẫu, ghi âm giọng mình và nhận điểm. Cần trình duyệt có nhận dạng giọng nói như Chrome, Edge hoặc Safari."
            points={['Nghe câu mẫu rồi nói theo', 'Biết chữ nào nói chưa đúng', 'Nghe lại giọng của chính mình']} to="/shadowing" action="Thử Shadowing"
            screen={
              <Screen path="/shadowing">
                <Chars />
                <div className="land-record"><span><Mic size={22} /></span><b>Nhấn để nói</b></div>
              </Screen>
            }
          />
          <Feature
            tag="Từ điển" title="Từ điển Trung – Việt, tra là hiểu" text="Tra bằng chữ Hán, pinyin hoặc tiếng Việt trong hơn 122.000 mục từ, rồi lưu vào danh sách để ôn."
            points={['Có pinyin, nghĩa tiếng Việt và phát âm', 'Lưu từ vào danh sách của riêng bạn', 'Ôn từ đã lưu bằng thẻ nhớ và trò chơi']} to="/dictionary" action="Mở từ điển"
            screen={
              <Screen path="/dictionary">
                <div className="land-entry">
                  <div><strong lang="zh-CN">{WORD.id}</strong><span translate="no">{WORD.pinyin}</span></div>
                  <Volume2 size={20} />
                </div>
                <ul className="land-senses"><li translate="no">{WORD.vi}</li><li><span lang="zh-CN">{WORD.example}</span><small translate="no">{WORD.exampleVi}</small></li></ul>
              </Screen>
            }
          />
          <Feature
            tag="Luyện nói" title="Hội thoại theo tình huống thực tế" text="Chào hỏi, gọi món, hỏi đường… Bạn trả lời từng lượt theo kịch bản viết sẵn, có từ gợi ý khi bí."
            points={['Từ gợi ý và câu mẫu cho mỗi lượt', 'Nói hoặc gõ câu trả lời', 'Tự tạo kịch bản của riêng bạn']} to="/speaking" action="Chọn tình huống"
            screen={
              <Screen path="/speaking">
                <div className="land-scenes">
                  {SCENARIOS.slice(0, 8).map((s) => <div key={s.id}><Cover hue={s.hue} emoji={s.emoji}><span className={`hsk hsk-${s.hsk}`}>{hskLabel(s.hsk)}</span></Cover><b>{s.title}</b></div>)}
                </div>
              </Screen>
            }
          />
        </section>

        <section>
          <Title icon={<BookOpen size={14} />} tag="HSK 3.0" title="Lộ trình từ vựng HSK">Theo chuẩn HSK 3.0 của kỳ thi chính thức từ tháng 12/2026. HSK 1, 2 và 3 đã sẵn sàng, các cấp còn lại đang được biên soạn.</Title>
          <div className="land-levels">
            {LEVELS.map((l, i) => {
              const ready = l.words.length > 0
              const body = (
                <>
                  <span className="row between"><span className="land-tag small">{l.name}</span>{!ready && <small>Sắp có</small>}</span>
                  <span>{LEVEL_NAMES[i]}</span>
                  <span><b>{(ready ? l.words.length : l.planned).toLocaleString(locale)}</b> từ vựng</span>
                </>
              )
              return ready
                ? <Link key={l.slug} className={`land-level level-${l.level}`} to={`/vocabulary/${l.slug}`}>{body}</Link>
                : <div key={l.slug} className="land-level">{body}</div>
            })}
          </div>
        </section>

        <section>
          <Title icon={<Zap size={14} className="amber" />} tag="Học theo cách của bạn" title="Học tiếng Trung mọi lúc mọi nơi">Mở trình duyệt là học, trên máy tính hay điện thoại.</Title>
          <div className="land-ways">
            <div className="land-card">
              <div className="row land-way"><span className="tile gray"><Globe size={20} /></span><div><h3>Ứng dụng web</h3><small>Dùng được ngay</small></div></div>
              <ul className="land-ticks">
                {['Dictation, Shadowing và luyện nói', 'Từ vựng HSK, danh sách từ và trò chơi', 'Từ điển Trung – Việt', 'Thống kê và chuỗi ngày học'].map((t) => <li key={t}><CircleCheck size={16} /> <span>{t}</span></li>)}
              </ul>
            </div>
            <div className="land-card">
              <div className="row land-way"><span className="tile gray"><RefreshCw size={20} /></span><div><h3>Đồng bộ nhiều máy</h3><small>Dùng được ngay</small></div></div>
              <ul className="land-ticks">
                {['Một tài khoản cho mọi thiết bị', 'Học tiếp trên điện thoại phần đang dở', 'Đổi máy không mất tiến độ'].map((t) => <li key={t}><CircleCheck size={16} /> <span>{t}</span></li>)}
              </ul>
            </div>
          </div>
          <div className="land-card land-free">
            <h3><Zap size={18} /> <span>Một tài khoản miễn phí cho mọi cách luyện</span></h3>
            <p><span><CircleCheck size={16} /> <span>Tiến độ lưu trong tài khoản</span></span><span><BookOpen size={16} /> <span>Tải được bản sao lưu</span></span></p>
          </div>
          <div className="land-more"><Link className="btn white land-btn" to="/register">Bắt đầu học miễn phí</Link></div>
        </section>

        <section className="land-band">
          <Title icon={<Layers size={14} />} tag="Có gì trong app" title="Đủ để bắt đầu từ hôm nay" />
          <dl className="land-numbers">
            <div><dd>{LESSONS.length}</dd><dt>Bài nghe luyện được</dt></div>
            <div><dd>{WORD_COUNT}</dd><dt>Từ vựng HSK 1–2</dt></div>
            <div><dd>{SCENARIOS.length}</dd><dt>Tình huống hội thoại</dt></div>
            <div><dd>{GAMES.length}</dd><dt>Trò chơi ôn từ</dt></div>
          </dl>
        </section>

        <section>
          <Title icon={<CircleHelp size={14} />} tag="Hỏi đáp" title="Câu hỏi hay gặp" />
          <div className="land-faq">
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>)}
          </div>
        </section>

        <section>
          <div className="land-end">
            <Sparkles size={34} /><Sparkles size={26} />
            <p>Bài đầu tiên chỉ có năm câu. Thử ngay nhé!</p>
            <Link className="btn land-btn" to="/register"><Sparkles size={16} /> Tạo tài khoản</Link>
          </div>
        </section>
      </main>

      <footer className="land-foot">
        <div>
          <div className="land-links">
            <div>
              <span className="brand-link"><Logo /> {BRAND}</span>
              <p>Học tiếng Trung chủ động cho người Việt: nghe chép, nói nhại, hội thoại và từ vựng HSK.</p>
            </div>
            {LINKS.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2>{g.title}</h2>
                {g.items.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
              </nav>
            ))}
            <div>
              <h2>Nguồn dữ liệu</h2>
              <a href="https://github.com/ph0ngp/CVDICT" target="_blank" rel="noreferrer">CVDICT</a>
              <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
            </div>
          </div>
          <small>{new Date().getFullYear()} © Copyright. All rights reserved</small>
        </div>
      </footer>
    </div>
  )
}
