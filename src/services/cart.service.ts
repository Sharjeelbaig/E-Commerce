import { apiClient } from './api'
import type { Product } from '../types/ecommerce'

export interface CartItemResponse {
  id: string
  userId: string
  productId: string
  quantity: number
  selectedVariants?: Record<string, string>
  product: Product
}

export const cartService = {
  async getCart() {
    const response = await apiClient.get<{ cart: CartItemResponse[] }>('/cart')
    return response.data
  },

  async addToCart(productId: string, quantity: number, selectedVariants?: Record<string, string>) {
    const response = await apiClient.post<{ cartItem: CartItemResponse }>('/cart', {
      productId,
      quantity,
      selectedVariants
    })
    return response.data
  },

  async updateQuantity(itemId: string, quantity: number) {
    const response = await apiClient.put<{ cartItem: CartItemResponse }>(`/cart/${itemId}`, { quantity })
    return response.data
  },

  async removeFromCart(itemId: string) {
    const response = await apiClient.delete(`/cart/${itemId}`)
    return response.data
  },

  async clearCart() {
    const response = await apiClient.delete('/cart/all/clear')
    return response.data
  }
}
