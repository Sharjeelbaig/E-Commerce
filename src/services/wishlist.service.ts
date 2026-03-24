import { apiClient } from './api'
import type { Product } from '../types/ecommerce'

export interface WishlistItemResponse {
  id: string
  userId: string
  productId: string
  product: Product
}

export const wishlistService = {
  async getWishlist() {
    const response = await apiClient.get<{ wishlist: WishlistItemResponse[] }>('/wishlist')
    return response.data
  },

  async toggleItem(productId: string) {
    const response = await apiClient.post<{ message: string; action: 'added' | 'removed' }>('/wishlist/toggle', { productId })
    return response.data
  },
  
  async clearWishlist() {
    const response = await apiClient.delete('/wishlist')
    return response.data
  }
}
