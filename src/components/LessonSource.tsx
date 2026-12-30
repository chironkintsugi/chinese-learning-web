import { ExternalLink } from 'lucide-react'

/** Names whose text it is. Only lessons from the admin area say so; the others were written for the app. */
export default function LessonSource({ source, sourceUrl }: { source?: string; sourceUrl?: string }) {
  if (!source) return null
  return (
    <p className="lesson-source"><span>Nguồn:</span> {sourceUrl
      ? <a className="link" href={sourceUrl} target="_blank" rel="noreferrer"><span translate="no">{source}</span> <ExternalLink size={12} /></a>
      : <span translate="no">{source}</span>}</p>
  )
}
