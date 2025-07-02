import { renderHook, act } from '@testing-library/react'
import { useProductFilters } from './useProductFilters'

describe('useProductFilters', () => {
  it('should initialize with default value', () => {
    const { result } = renderHook(() => useProductFilters())
    
    expect(result.current.value).toBe('')
  })

  it('should update value', () => {
    const { result } = renderHook(() => useProductFilters())
    
    act(() => {
      result.current.setValue('test')
    })
    
    expect(result.current.value).toBe('test')
  })
})
