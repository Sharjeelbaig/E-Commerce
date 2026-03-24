import { apiClient } from './api'
import type { Order } from '../types/ecommerce'

export const orderService = {
  async getOrders(status?: string) {
    const response = await apiClient.get<{ orders: Order[] }>(status ? `/orders?status=${status}` : '/orders')
    return response.data
  },

  async getOrderById(id: string) {
    const response = await apiClient.get<{ order: Order }>(`/orders/${id}`)
    return response.data
  },

  async createOrder(data: { shippingAddressId: string; billingAddressId: string; paymentMethod: string }) {
    const response = await apiClient.post<{ order: Order }>('/orders', data)
    return response.data
  }
}
