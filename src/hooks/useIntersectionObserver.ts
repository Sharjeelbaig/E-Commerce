import { useState, useEffect, useRef } from 'react'

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean
}

/**
 * Custom hook for intersection observer (lazy loading, animations, etc.)
 */
export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const { freezeOnceVisible = false, ...observerOptions } = options
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null)
  const elementRef = useRef<Element | null>(null)
  const frozenRef = useRef(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      if (frozenRef.current) return

      setEntry(entry)

      if (freezeOnceVisible && entry.isIntersecting) {
        frozenRef.current = true
      }
    }, observerOptions)

    observer.observe(element)

    return () => {
      observer.disconnect()
      frozenRef.current = false
    }
  }, [freezeOnceVisible, observerOptions])

  return {
    ref: elementRef,
    entry,
    isIntersecting: entry?.isIntersecting ?? false,
    isVisible: entry?.isIntersecting ?? false,
  }
}

/**
 * Hook specifically for lazy loading content
 */
export function useLazyLoad(options: UseIntersectionObserverOptions = {}) {
  const { isVisible, ref } = useIntersectionObserver({
    freezeOnceVisible: true,
    threshold: 0.1,
    ...options,
  })

  return { isVisible, ref }
}
