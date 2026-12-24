import { useStore } from '../store'
import Avatar from './Avatar'

export default function MyAvatar({ size }: { size?: number }) {
  const { ownName, profile, isPremium } = useStore()
  return <Avatar name={ownName} color="#2f6690" size={size} src={profile.avatar} premium={isPremium} />
}
