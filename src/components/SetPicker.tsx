import { LEVELS, type findSet } from '../vocab'
import PickMenu from './PickMenu'

type Props = {
  set: NonNullable<ReturnType<typeof findSet>>
  /** Also offers a whole level as one set. */
  whole?: boolean
  onPick: (key: string) => void
}

/** Chooses a level and one of its sets. */
export default function SetPicker({ set, whole, onPick }: Props) {
  return (
    <>
      <div className="pills solid" role="group" aria-label="Cấp độ">
        {LEVELS.filter((l) => l.words.length).map((l) => <button key={l.slug} aria-pressed={set.level === l} onClick={() => onPick(whole ? l.slug : `${l.slug}-1`)}>{l.name}</button>)}
      </div>
      <PickMenu className="set-picker" label="Phần" value={set.key} onChange={onPick} options={[
        ...(whole ? [{ value: set.level.slug, label: `Cả cấp (${set.level.words.length} từ)` }] : []),
        ...set.level.parts.map((p) => ({ value: `${set.level.slug}-${p.n}`, label: <>{p.n}{'. '}{p.topic}</> })),
      ]} />
    </>
  )
}
