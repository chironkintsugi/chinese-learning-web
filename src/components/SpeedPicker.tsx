import Segmented from './Segmented'

export const SPEEDS = ['0.5', '0.75', '1', '1.25', '1.5'] as const
export type Speed = (typeof SPEEDS)[number]

export default function SpeedPicker({ value, onChange }: { value: Speed; onChange: (s: Speed) => void }) {
  return <Segmented small label="Tốc độ" value={value} onChange={onChange} options={SPEEDS.map((s) => ({ value: s, label: `${s}x` }))} />
}
