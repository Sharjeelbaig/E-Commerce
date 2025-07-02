import { useState, useCallback, useRef, useEffect } from 'react'

interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

interface UseAsyncOptions {
  onSuccess?: (data: any) => void
  onError?: (error: Error) => void
  immediate?: boolean
}

/**
 * Custom hook for handling async operations with proper state management
 * @param asyncFunction - The async function to execute
 * @param options - Configuration options
 */
export function useAsync<T>(
  asyncFunction: (...args: any[]) => Promise<T>,
  options: UseAsyncOptions = {}
) {
  const { onSuccess, onError, immediate = false } = options
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  })

  const mountedRef = useRef(true)
  const lastCallIdRef = useRef(0)

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  const execute = useCallback(
    async (...args: any[]) => {
      const callId = ++lastCallIdRef.current

      setState(prev => ({ ...prev, loading: true, error: null }))

      try {
        const data = await asyncFunction(...args)

        if (mountedRef.current && callId === lastCallIdRef.current) {
          setState({ data, loading: false, error: null })
          onSuccess?.(data)
        }

        return data
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error(String(error))

        if (mountedRef.current && callId === lastCallIdRef.current) {
          setState({ data: null, loading: false, error: errorObj })
          onError?.(errorObj)
        }

        throw errorObj
      }
    },
    [asyncFunction, onSuccess, onError]
  )

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null })
  }, [])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  return {
    ...state,
    execute,
    reset,
  }
}
