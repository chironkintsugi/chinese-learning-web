import { LEVELS, type findSet } from '../vocab'
import PickMenu from './PickMenu'

type Props = {
  set: NonNullable<ReturnType<typeof findSet>>
  onPick: (key: string) => void
}

/** Chooses a level as a whole or one of its sets. */
export default function SetPicker({ set, onPick }: Props) {
  return (
    <>
      <div className="pills" role="group" aria-label="Cấp độ">
        {LEVELS.filter((l) => l.words.length).map((l) => <button key={l.slug} aria-pressed={set.level === l} onClick={() => onPick(l.slug)}>{l.name}</button>)}
      </div>
      <PickMenu className="set-picker" label="Phần" value={set.key} onChange={onPick} options={[
        { value: set.level.slug, label: `Cả cấp (${set.level.words.length} từ)` },
        ...set.level.parts.map((p) => ({ value: `${set.level.slug}-${p.n}`, label: <>{p.n}{'. '}{p.topic}</> })),
      ]} />
    </>
  )
}
