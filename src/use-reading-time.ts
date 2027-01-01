import { useEffect, useRef } from 'react'
import { useStore } from './store'

// In seconds
/** Opening an article by mistake is not practice yet. */
const GLANCE = 10
/** Saved in parts, so that little is lost when the tab is closed. */
const PART = 30
/** Whoever does nothing for so long has probably left. A screen full of text takes a while without scrolling. */
const IDLE = 120

const SIGNS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'] as const

/** Counts the time as practice while the page is in sight and somebody reads. */
export function useReadingTime() {
  const { addPractice } = useStore()
  const add = useRef(addPractice)
  add.current = addPractice

  useEffect(() => {
    let read = 0
    let saved = 0
    let last = performance.now()
    let sign = last
    const onSign = () => { sign = performance.now() }
    const save = () => {
      if (read < GLANCE || read === saved) return
      add.current('reading', (read - saved) / 60)
      saved = read
    }
    const timer = setInterval(() => {
      const now = performance.now()
      // At most two seconds at once: the computer may have slept
      if (!document.hidden && now - sign < IDLE * 1000) read += Math.min(now - last, 2000) / 1000
      last = now
      if (read - saved >= PART) save()
    }, 1000)
    const onVisibility = () => {
      if (document.hidden) save()
      else onSign()
    }
    for (const name of SIGNS) window.addEventListener(name, onSign, { passive: true, capture: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearInterval(timer)
      for (const name of SIGNS) window.removeEventListener(name, onSign, { capture: true })
      document.removeEventListener('visibilitychange', onVisibility)
      save()
    }
  }, [])
}
