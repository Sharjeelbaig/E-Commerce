import { renderHook, act } from '@testing-library/react'
import { useCheckout } from './useCheckout'

describe('useCheckout', () => {
  it('should initialize with default value', () => {
    const { result } = renderHook(() => useCheckout())
    
    expect(result.current.value).toBe('')
  })

  it('should update value', () => {
    const { result } = renderHook(() => useCheckout())
    
    act(() => {
      result.current.setValue('test')
    })
    
    expect(result.current.value).toBe('test')
  })
})
