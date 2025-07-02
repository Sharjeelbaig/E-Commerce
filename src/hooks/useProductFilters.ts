import { useCallback } from 'react'
import { useProductStore } from '../store/useProductStore'

export function useProductFilters() {
  const {
    filteredProducts,
    searchQuery,
    selectedCategory,
    filters,
    sortBy,
    isLoading,
    setSearchQuery,
    setCategory,
    setFilters,
    setSortBy,
    clearFilters
  } = useProductStore()

  const updatePriceRange = useCallback((min: number, max: number) => {
    setFilters({ priceRange: [min, max] })
  }, [setFilters])

  const toggleCategory = useCallback((category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category]
    
    setFilters({ categories: newCategories })
  }, [filters.categories, setFilters])

  const setMinRating = useCallback((rating: number) => {
    setFilters({ rating })
  }, [setFilters])

  const toggleInStockOnly = useCallback(() => {
    setFilters({ inStock: !filters.inStock })
  }, [filters.inStock, setFilters])

  const toggleTag = useCallback((tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag]
    
    setFilters({ tags: newTags })
  }, [filters.tags, setFilters])

  const getActiveFilterCount = useCallback(() => {
    let count = 0
    
    if (searchQuery) count++
    if (selectedCategory) count++
    if (filters.categories.length > 0) count++
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000) count++
    if (filters.rating > 0) count++
    if (filters.inStock) count++
    if (filters.tags.length > 0) count++
    
    return count
  }, [searchQuery, selectedCategory, filters])

  const resetFilters = useCallback(() => {
    clearFilters()
  }, [clearFilters])

  return {
    // State
    products: filteredProducts,
    searchQuery,
    selectedCategory,
    filters,
    sortBy,
    isLoading,
    
    // Actions
    setSearchQuery,
    setCategory,
    setSortBy,
    updatePriceRange,
    toggleCategory,
    setMinRating,
    toggleInStockOnly,
    toggleTag,
    resetFilters,
    
    // Computed
    activeFilterCount: getActiveFilterCount()
  }
}
