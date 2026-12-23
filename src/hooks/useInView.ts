import { useEffect, useRef } from 'react'

// Trigger CSS sequences on entry, even for sections deep in the page.
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([item]) => {
      item.target.classList.toggle('in-view', item.intersectionRatio >= 0.15)
    }, { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}
