import { memo, ComponentType, ReactElement } from 'react'
import { useLazyLoad } from '@/hooks/useIntersectionObserver'

/**
 * Higher-order component for memoizing components with custom comparison
 * @param Component - Component to memoize
 * @param areEqual - Custom comparison function (optional)
 */
export function withMemo<T extends Record<string, any>>(
  Component: ComponentType<T>,
  areEqual?: (prevProps: T, nextProps: T) => boolean
) {
  const MemoizedComponent = memo(Component, areEqual)
  MemoizedComponent.displayName = `withMemo(${Component.displayName || Component.name})`
  return MemoizedComponent
}

/**
 * Higher-order component for lazy loading components
 * @param Component - Component to lazy load
 * @param fallback - Loading fallback component
 */
export function withLazyLoad<T extends Record<string, any>>(
  Component: ComponentType<T>,
  fallback: ReactElement = <div>Loading...</div>
) {
  const LazyComponent = (props: T) => {
    const { isVisible, ref } = useLazyLoad()

    return (
      <div ref={ref as any}>
        {isVisible ? <Component {...props} /> : fallback}
      </div>
    )
  }

  LazyComponent.displayName = `withLazyLoad(${Component.displayName || Component.name})`
  return LazyComponent
}

// Export for convenience
export { memo } from 'react'
