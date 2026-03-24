import { create } from 'zustand'
import type { Product, FilterOptions, SortOption } from '../types/ecommerce'
import { productService } from '../services/product.service'

interface ProductState {
  allProducts: Product[]
  filteredProducts: Product[]
  searchQuery: string
  selectedCategory: string
  filters: FilterOptions
  sortBy: string
  isLoading: boolean
  
  // Actions
  setSearchQuery: (query: string) => void
  setCategory: (category: string) => void
  setFilters: (filters: Partial<FilterOptions>) => void
  setSortBy: (sortBy: string) => void
  clearFilters: () => void
  loadProducts: () => void
  getProductById: (id: string) => Product | undefined
  getRelatedProducts: (productId: string, limit?: number) => Product[]
  applyFiltersAndSort: () => void
}

const defaultFilters: FilterOptions = {
  categories: [],
  priceRange: [0, 5000],
  rating: 0,
  inStock: false,
  tags: []
}

export const sortOptions: SortOption[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'reviews', label: 'Most Reviews' }
]

export const useProductStore = create<ProductState>((set, get) => ({
  allProducts: [],
  filteredProducts: [],
  searchQuery: '',
  selectedCategory: '',
  filters: defaultFilters,
  sortBy: 'featured',
  isLoading: false,

  setSearchQuery: (query) => {
    set({ searchQuery: query })
    get().applyFiltersAndSort()
  },

  setCategory: (category) => {
    set({ selectedCategory: category })
    get().applyFiltersAndSort()
  },

  setFilters: (newFilters) => {
    set(state => ({
      filters: { ...state.filters, ...newFilters }
    }))
    get().applyFiltersAndSort()
  },

  setSortBy: (sortBy) => {
    set({ sortBy })
    get().applyFiltersAndSort()
  },

  clearFilters: () => {
    set({
      filters: defaultFilters,
      searchQuery: '',
      selectedCategory: '',
      sortBy: 'featured'
    })
    get().applyFiltersAndSort()
  },

  loadProducts: async () => {
    set({ isLoading: true })
    try {
      const { products } = await productService.getProducts()
      set({
        allProducts: products,
        filteredProducts: products, // applyFiltersAndSort handles filtering
        isLoading: false
      })
      get().applyFiltersAndSort()
    } catch (error) {
      console.error('Failed to load products', error)
      set({ isLoading: false })
    }
  },

  getProductById: (id) => {
    return get().allProducts.find(product => product.id === id)
  },

  getRelatedProducts: (productId, limit = 4) => {
    const { allProducts } = get()
    const product = allProducts.find(p => p.id === productId)
    
    if (!product) return []

    const related = allProducts
      .filter(p => 
        p.id !== productId && 
        (p.category === product.category || p.subcategory === product.subcategory)
      )
      .slice(0, limit)

    return related
  },

  applyFiltersAndSort: () => {
    const { allProducts, searchQuery, selectedCategory, filters, sortBy } = get()
    
    let filtered = [...allProducts]

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query)) ||
        product.category.toLowerCase().includes(query)
      )
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(product =>
        product.category === selectedCategory || product.subcategory === selectedCategory
      )
    }

    // Apply other filters
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        filters.categories.includes(product.category) ||
        (product.subcategory && filters.categories.includes(product.subcategory))
      )
    }

    // Price range filter
    filtered = filtered.filter(product => {
      const price = product.salePrice || product.price
      return price >= filters.priceRange[0] && price <= filters.priceRange[1]
    })

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating)
    }

    // In stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock)
    }

    // Tags filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(product =>
        filters.tags.some(tag => product.tags.includes(tag))
      )
    }

    // Apply sorting
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'price-low-high':
        filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price))
        break
      case 'price-high-low':
        filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price))
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'featured':
      default:
        // Keep original order for featured
        break
    }

    set({ filteredProducts: filtered })
  }
}))

// Initialize products on store creation
useProductStore.getState().loadProducts()
