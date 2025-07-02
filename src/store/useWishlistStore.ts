import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types/ecommerce'
import { products } from '../constants/mockData'

interface WishlistState {
  items: string[] // Product IDs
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

      addItem: (productId) => {
        set(state => ({
          items: state.items.includes(productId) 
            ? state.items 
            : [...state.items, productId]
        }))
      },

      removeItem: (productId) => {
        set(state => ({
          items: state.items.filter(id => id !== productId)
        }))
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
      },

      isInWishlist: (productId) => {
        return get().items.includes(productId)
      },

      getWishlistProducts: () => {
        const { items } = get()
        return items
          .map(id => products.find(p => p.id === id))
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
