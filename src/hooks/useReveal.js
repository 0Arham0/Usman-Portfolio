import { useEffect } from 'react'

// Adds `.is-visible` to any `.reveal` element when it enters the viewport.
// Supports staggering via a `data-delay` attribute (ms).
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const delay = Number(el.dataset.delay || 0)
          setTimeout(() => el.classList.add('is-visible'), delay)
          io.unobserve(el)
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
