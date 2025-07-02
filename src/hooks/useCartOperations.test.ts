import { renderHook, act } from '@testing-library/react'
import { useCartOperations } from './useCartOperations'

describe('useCartOperations', () => {
  it('should initialize with default value', () => {
    const { result } = renderHook(() => useCartOperations())
    
    expect(result.current.value).toBe('')
  })

  it('should update value', () => {
    const { result } = renderHook(() => useCartOperations())
    
    act(() => {
      result.current.setValue('test')
    })
    
    expect(result.current.value).toBe('test')
  })
})
