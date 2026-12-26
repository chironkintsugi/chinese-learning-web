import { useEffect, useState } from 'react'

/** Link that leaves the app through the server, which takes a moment. It shows that it is waiting. */
export default function AwayLink({ onClick, ...link }: React.ComponentProps<'a'>) {
  const [left, setLeft] = useState(false)
  useEffect(() => {
    // The back button may bring the page back exactly as it was left
    const back = () => setLeft(false)
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])
  return (
    <a
      {...link} aria-busy={left}
      onClick={(e) => {
        onClick?.(e)
        if (!e.ctrlKey && !e.metaKey && !e.shiftKey) setLeft(true)
      }}
    />
  )
}
