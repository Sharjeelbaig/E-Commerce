import { apiClient } from './api'
import type { User, LoginCredentials, RegisterCredentials, AuthResponse } from '../types/ecommerce'

export const authService = {
  async login(credentials: LoginCredentials) {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials)
    return response.data
  },

  async register(credentials: RegisterCredentials) {
    const response = await apiClient.post<AuthResponse>('/auth/register', credentials)
    return response.data
  },

  async firebaseLogin(idToken: string, firstName?: string, lastName?: string) {
    const response = await apiClient.post<AuthResponse>('/auth/firebase', { idToken, firstName, lastName })
    return response.data
  },

  async logout() {
    // Optional: Call backend to invalidate token if implemented
    return Promise.resolve()
  },

  async getMe() {
    const response = await apiClient.get<{ user: User }>('/auth/me')
    return response.data
  }
}
