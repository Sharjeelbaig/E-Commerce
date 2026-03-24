import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from '../types/ecommerce'
import { useProductStore } from './useProductStore'
import { cartService } from '../services/cart.service'
import { useAuthStore } from './useAuthStore'
import toast from 'react-hot-toast'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (productId: string, quantity?: number, selectedVariants?: Record<string, string>) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  getItem: (productId: string) => CartItem | undefined
  getItemCount: () => number
  getSubtotal: () => number
  getTax: () => number
  getShipping: () => number
  getTotal: () => number
  getCartProducts: () => Array<{ product: Product; cartItem: CartItem }>
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (productId, quantity = 1, selectedVariants = {}) => {
        set(state => {
          const existingItem = state.items.find(item => 
            item.productId === productId && 
            JSON.stringify(item.selectedVariants) === JSON.stringify(selectedVariants)
          )

          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.productId === productId && 
                JSON.stringify(item.selectedVariants) === JSON.stringify(selectedVariants)
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            }
          }

          return {
            items: [...state.items, { productId, quantity, selectedVariants }]
          }
        })
        
        toast.success('Added to cart')
        
        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          cartService.addToCart(productId, quantity, selectedVariants).catch(console.error)
        }
      },

      removeItem: (productId) => {
        set(state => ({
          items: state.items.filter(item => item.productId !== productId)
        }))
        
        toast.success('Removed from cart')

        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          // Note: In a real app we would use the itemId instead of productId
        }
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        set(state => ({
          items: state.items.map(item =>
            item.productId === productId
              ? { ...item, quantity }
              : item
          )
        }))
      },

      clearCart: () => {
        set({ items: [] })
        
        toast.success('Cart cleared')

        const { isAuthenticated } = useAuthStore.getState()
        if (isAuthenticated) {
          cartService.clearCart().catch(console.error)
        }
      },

      toggleCart: () => {
        set(state => ({ isOpen: !state.isOpen }))
      },

      getItem: (productId) => {
        return get().items.find(item => item.productId === productId)
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getSubtotal: () => {
        const { items } = get()
        const { allProducts } = useProductStore.getState()
        return items.reduce((total, item) => {
          const product = allProducts.find(p => p.id === item.productId)
          if (!product) return total
          const price = product.salePrice || product.price
          return total + (price * item.quantity)
        }, 0)
      },

      getTax: () => {
        const subtotal = get().getSubtotal()
        return subtotal * 0.08 // 8% tax rate
      },

      getShipping: () => {
        const subtotal = get().getSubtotal()
        return subtotal > 100 ? 0 : 9.99 // Free shipping over $100
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const tax = get().getTax()
        const shipping = get().getShipping()
        return subtotal + tax + shipping
      },

      getCartProducts: () => {
        const { items } = get()
        const { allProducts } = useProductStore.getState()
        return items.map(item => {
          const product = allProducts.find(p => p.id === item.productId)
          return { product: product!, cartItem: item }
        }).filter(item => item.product)
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items })
    }
  )
)
