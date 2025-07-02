import { useCallback } from 'react'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'
import type { Product } from '../types/ecommerce'

export function useCartOperations() {
  const cart = useCartStore()
  const { isAuthenticated } = useAuthStore()

  const addToCart = useCallback((
    product: Product, 
    quantity: number = 1, 
    selectedVariants?: Record<string, string>
  ) => {
    if (!product.inStock) {
      throw new Error('Product is out of stock')
    }

    if (product.stockCount) {
      const existingItem = cart.getItem(product.id)
      const currentQuantity = existingItem?.quantity || 0
      if (currentQuantity + quantity > product.stockCount) {
        throw new Error('Not enough stock available')
      }
    }

    cart.addItem(product.id, quantity, selectedVariants)
    
    // Show success message or toast here
    console.log(`Added ${product.name} to cart`)
  }, [cart])

  const removeFromCart = useCallback((productId: string) => {
    cart.removeItem(productId)
    console.log('Removed item from cart')
  }, [cart])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 0) return
    
    cart.updateQuantity(productId, quantity)
  }, [cart])

  const proceedToCheckout = useCallback(() => {
    if (!isAuthenticated) {
      // Redirect to login or open login modal
      throw new Error('Please login to proceed to checkout')
    }

    if (cart.items.length === 0) {
      throw new Error('Your cart is empty')
    }

    // Navigate to checkout
    return true
  }, [isAuthenticated, cart.items])

  const getCartSummary = useCallback(() => {
    return {
      itemCount: cart.getItemCount(),
      subtotal: cart.getSubtotal(),
      tax: cart.getTax(),
      shipping: cart.getShipping(),
      total: cart.getTotal(),
      items: cart.getCartProducts()
    }
  }, [cart])

  return {
    addToCart,
    removeFromCart,
    updateQuantity,
    proceedToCheckout,
    getCartSummary,
    isOpen: cart.isOpen,
    toggleCart: cart.toggleCart,
    clearCart: cart.clearCart
  }
}
