import { MessageSquarePlus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FeedbackLink() {
  return <Link className="btn pill white" to="/feedback"><MessageSquarePlus size={16} /> Chia sẻ và góp ý cho App</Link>
}
