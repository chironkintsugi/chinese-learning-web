/** Monochrome illustration for each game. */
const star = (x: number, y: number, r = 5) => <path key={`${x}-${y}`} d={`M${x} ${y - r}q${r * 0.2} ${r * 0.8} ${r} ${r}q-${r * 0.8} ${r * 0.2}-${r} ${r}q-${r * 0.2}-${r * 0.8}-${r}-${r}q${r * 0.8}-${r * 0.2} ${r}-${r}z`} fill="#fff" />
const card = (x: number, y: number, w = 40, h = 26, rot = 0) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect width={w} height={h} rx="6" fill="#f4f4f4" />
    <path d={`M8 ${h * 0.38}h${w - 16}M8 ${h * 0.66}h${w - 24}`} stroke="#777" strokeWidth="3" strokeLinecap="round" />
  </g>
)

const ART: Record<string, React.ReactNode> = {
  'word-shooter': (
    <>
      <path d="M46 34l16-12 18 6 5 22-10 18-22 2-13-14z" fill="#ececec" /><rect x="47" y="42" width="31" height="9" rx="4" fill="#222" />
      <path d="M105 22l14-6 12 8 1 15-12 9-15-6z" fill="#d6d6d6" /><rect x="107" y="28" width="20" height="7" rx="3.5" fill="#222" />
      <g fill="#f4f4f4"><path d="M40 90l10-3 2 9-9 3z" /><path d="M72 84l9 4-4 8-8-4z" /><path d="M46 112l9-2 1 10-9-1z" /><path d="M74 112l8 3-4 8-8-5z" /></g>
      {star(62, 103, 11)}{star(24, 26)}{star(92, 72, 4)}{star(150, 60, 4)}{star(200, 130, 4)}{star(228, 28, 4)}
      <g transform="translate(190 100) rotate(-38)"><path d="M0-30q14 14 12 36h-24q-2-22 12-36z" fill="#f4f4f4" /><circle cy="-6" r="5" fill="#555" /><path d="M-12 0l-9 14 11-4zM12 0l9 14-11-4z" fill="#bbb" /><path d="M-5 9h10l-5 14z" fill="#999" /></g>
      <g fill="none" stroke="#aaa" strokeWidth="2.5"><circle cx="246" cy="78" r="13" /><path d="M246 58v12M246 86v12M226 78h12M254 78h12" /></g>
    </>
  ),
  'quiz': (
    <>
      <g transform="rotate(-6 74 90)"><rect x="32" y="46" width="84" height="84" rx="10" fill="#bdbdbd" /><rect x="40" y="62" width="68" height="60" rx="5" fill="#f4f4f4" /><circle cx="53" cy="76" r="7" fill="#aaa" /><path d="M66 73h34M66 81h24M48 94h52M48 103h52M48 112h36" stroke="#999" strokeWidth="4" strokeLinecap="round" /></g>
      <circle cx="108" cy="50" r="17" fill="#8d8d8d" /><circle cx="108" cy="50" r="12" fill="#f4f4f4" /><path d="M108 42v8l5 4" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {(['A', 'B', 'C', 'D'] as const).map((l, i) => (
        <g key={l} transform={`translate(${174 + (i % 2) * 46} ${54 + Math.floor(i / 2) * 32})`}><rect width="41" height="27" rx="6" fill="#f4f4f4" /><text x={l === 'B' ? 13 : 20.5} y="19" textAnchor="middle" fontSize="15" fontWeight="800" fill="#222">{l}</text>{l === 'B' && <path d="M23 14l4 5 8-11" stroke="#222" strokeWidth="3.500" fill="none" strokeLinecap="round" />}</g>
      ))}
      {star(22, 128, 7)}{star(236, 136, 6)}{star(150, 34, 5)}
    </>
  ),
  'matching': (
    <>
      {[36, 67, 98].map((y) => card(42, y))}{[67, 98].map((y) => card(206, y))}{card(216, 34, 28, 26, 12)}
      <path d="M84 116q62 48 122 0" fill="none" stroke="#f4f4f4" strokeWidth="7" /><path d="M84 116q62 48 122 0" fill="none" stroke="#444" strokeWidth="2" strokeDasharray="1 6" strokeLinecap="round" />
      <circle cx="145" cy="139" r="9" fill="#aaa" /><path d="M141 139l3 3 6-7" stroke="#111" strokeWidth="2.5" fill="none" />
      <circle cx="145" cy="32" r="15" fill="#f4f4f4" /><circle cx="145" cy="32" r="10" fill="#cfcfcf" /><path d="M145 25v7l5 3" stroke="#222" strokeWidth="2.5" fill="none" /><path d="M118 26l8 3M118 38l8-2M172 26l-8 3M172 38l-8-2" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      {star(96, 98, 6)}{star(194, 98, 6)}{star(32, 132, 4)}
    </>
  ),
  'drag-and-drop': (
    <>
      <rect x="25" y="70" width="74" height="21" rx="7" fill="#f4f4f4" /><path d="M34 80h12M78 80h12" stroke="#222" strokeWidth="4" strokeLinecap="round" /><rect x="51" y="75" width="21" height="10" rx="4" fill="none" stroke="#222" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="25" y="95" width="74" height="21" rx="7" fill="#f4f4f4" /><path d="M34 105h12M54 105h12M76 105h10" stroke="#222" strokeWidth="4" strokeLinecap="round" /><circle cx="99" cy="98" r="8" fill="#f4f4f4" stroke="#444" /><path d="M95 98l3 3 5-6" stroke="#222" strokeWidth="2" fill="none" />
      <g transform="translate(68 40) rotate(-12)"><rect width="36" height="16" rx="7" fill="#f4f4f4" /><path d="M10 8h16" stroke="#222" strokeWidth="4" strokeLinecap="round" /></g><path d="M104 46l12 5-5 2-2 5z" fill="#fff" stroke="#222" />
      {[[196, 50, -8], [208, 72, 6], [198, 99, -4]].map(([x, y, r]) => <g key={y} transform={`translate(${x} ${y}) rotate(${r})`}><rect width="50" height="18" rx="8" fill="#f4f4f4" /><path d="M12 9h26" stroke="#222" strokeWidth="4" strokeLinecap="round" /></g>)}
      {star(62, 34, 5)}{star(118, 34, 4)}
    </>
  ),
}

export default function Art({ id }: { id: string }) {
  return <svg className="game-art" viewBox="0 0 290 164" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{ART[id]}</svg>
}
