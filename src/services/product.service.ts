import { apiClient } from './api'
import type { Product, Category } from '../types/ecommerce'

export const productService = {
  async getProducts(params?: { search?: string; category?: string; minPrice?: number; maxPrice?: number; sort?: string; page?: number; limit?: number }) {
    const query = new URLSearchParams(params as any).toString()
    const response = await apiClient.get<{ products: Product[]; pagination: any }>(`/products?${query}`)
    return response.data
  },

  async getProductById(id: string) {
    const response = await apiClient.get<{ product: Product }>(`/products/${id}`)
    return response.data
  },

  async getCategories() {
    const response = await apiClient.get<{ categories: Category[] }>('/products/categories')
    return response.data
  }
}
