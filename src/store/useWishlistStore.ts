import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types/ecommerce'
import { wishlistService } from '../services/wishlist.service'
import { useAuthStore } from './useAuthStore'
import { useProductStore } from './useProductStore'
import toast from 'react-hot-toast'

interface WishlistState {
  items: string[] // Product IDs
  fetchWishlist: () => Promise<void>
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  toggleItem: (productId: string) => void
  clearWishlist: () => void
  isInWishlist: (productId: string) => boolean
  getWishlistProducts: () => Product[]
  getItemCount: () => number
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      fetchWishlist: async () => {
        try {
          const { wishlist } = await wishlistService.getWishlist()
          set({ items: wishlist.map(w => w.productId) })
        } catch (error) {
          console.error('Failed to fetch wishlist', error)
        }
      },

      addItem: (productId) => {
        set(state => ({
          items: state.items.includes(productId) 
            ? state.items 
            : [...state.items, productId]
        }))
        toast.success('Added to wishlist')
        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          wishlistService.toggleItem(productId).catch(console.error)
        }
      },

      removeItem: (productId) => {
        set(state => ({
          items: state.items.filter(id => id !== productId)
        }))
        toast.success('Removed from wishlist')
        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          wishlistService.toggleItem(productId).catch(console.error)
        }
      },

      toggleItem: (productId) => {
        const { items } = get()
        if (items.includes(productId)) {
          get().removeItem(productId)
        } else {
          get().addItem(productId)
        }
      },

      clearWishlist: () => {
        set({ items: [] })
        toast.success('Wishlist cleared')
        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          wishlistService.clearWishlist().catch(console.error)
        }
      },

      isInWishlist: (productId) => {
        return get().items.includes(productId)
      },

      getWishlistProducts: () => {
        const { items } = get()
        const { allProducts } = useProductStore.getState()
        return items
          .map(id => allProducts.find(p => p.id === id))
          .filter(Boolean) as Product[]
      },

      getItemCount: () => {
        return get().items.length
      }
    }),
    {
      name: 'wishlist-storage'
    }
  )
)
