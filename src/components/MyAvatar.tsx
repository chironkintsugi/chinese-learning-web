import { useStore } from '../store'
import Avatar from './Avatar'

export default function MyAvatar({ size }: { size?: number }) {
  const { name, profile, isPremium } = useStore()
  return <Avatar name={name} color="#2f6690" size={size} src={profile.avatar} premium={isPremium} />
}
