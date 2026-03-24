import { apiClient } from './api'
import type { User, Address, PaymentMethod } from '../types/ecommerce'

export const userService = {
  async getProfile() {
    const response = await apiClient.get<{ user: User }>('/user/profile')
    return response.data
  },

  async updateProfile(data: Partial<User>) {
    const response = await apiClient.put<{ user: User }>('/user/profile', data)
    return response.data
  },

  async getAddresses() {
    const response = await apiClient.get<{ addresses: Address[] }>('/user/addresses')
    return response.data
  },

  async addAddress(address: Omit<Address, 'id'>) {
    const response = await apiClient.post<{ address: Address }>('/user/addresses', address)
    return response.data
  },

  async updateAddress(id: string, address: Partial<Address>) {
    const response = await apiClient.put<{ address: Address }>(`/user/addresses/${id}`, address)
    return response.data
  },

  async deleteAddress(id: string) {
    const response = await apiClient.delete(`/user/addresses/${id}`)
    return response.data
  },

  async addPaymentMethod(method: Omit<PaymentMethod, 'id'>) {
    const response = await apiClient.post<{ paymentMethod: PaymentMethod }>('/user/payment-methods', method)
    return response.data
  },

  async deletePaymentMethod(id: string) {
    const response = await apiClient.delete(`/user/payment-methods/${id}`)
    return response.data
  }
}
