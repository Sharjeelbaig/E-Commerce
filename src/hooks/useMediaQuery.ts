import { useState, useEffect } from 'react'
import { BREAKPOINTS } from '@/constants'

/**
 * Custom hook for responsive media queries
 * @param query - Media query string or breakpoint key
 * @returns boolean indicating if the media query matches
 */
export function useMediaQuery(
  query: string | keyof typeof BREAKPOINTS
): boolean {
  const getMediaQuery = (q: string | keyof typeof BREAKPOINTS) => {
    if (typeof q === 'string') return q
    return `(min-width: ${BREAKPOINTS[q]}px)`
  }

  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(getMediaQuery(query)).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(getMediaQuery(query))

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    mediaQuery.addEventListener('change', handler)

    // Set initial value
    setMatches(mediaQuery.matches)

    return () => mediaQuery.removeEventListener('change', handler)
  }, [query])

  return matches
}

/**
 * Hook for common responsive breakpoints
 */
export function useBreakpoint() {
  const isSmAndUp = useMediaQuery('SM')
  const isMdAndUp = useMediaQuery('MD')
  const isLgAndUp = useMediaQuery('LG')
  const isXlAndUp = useMediaQuery('XL')
  const is2XlAndUp = useMediaQuery('2XL')

  return {
    isSmAndUp,
    isMdAndUp,
    isLgAndUp,
    isXlAndUp,
    is2XlAndUp,
    // Specific ranges
    isSm: isSmAndUp && !isMdAndUp,
    isMd: isMdAndUp && !isLgAndUp,
    isLg: isLgAndUp && !isXlAndUp,
    isXl: isXlAndUp && !is2XlAndUp,
    is2Xl: is2XlAndUp,
  }
}
